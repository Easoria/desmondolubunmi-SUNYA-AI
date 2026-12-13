"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { readAnnualReport, saveCharity, scrapeIntoDraft, verifyCharity } from "@/app/actions";
import { verifyBlockers } from "@/lib/canon/gate";
import { euro, formatShare, statutoryShare, unitEstimateSentence } from "@/lib/canon/unit-math";
import type { Charity, ServiceKind } from "@/lib/types";

const INDUSTRIES = ["tobacco", "alcohol", "gambling", "adult", "weapons"];

export function TruthProfile({ initial }: { initial: Charity }) {
  const router = useRouter();
  const [charity, setCharity] = useState(initial);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(charity.scrapeNotes);
  const [blockers, setBlockers] = useState<string[]>([]);
  const blockersNow = useMemo(() => verifyBlockers(charity), [charity]);
  const estimate = unitEstimateSentence(charity);
  const share = statutoryShare(charity);

  function patch(partial: Partial<Charity>) {
    setCharity((current) => ({ ...current, ...partial }));
  }

  function patchCapacity(partial: Partial<Charity["capacity"]>) {
    setCharity((current) => ({ ...current, capacity: { ...current.capacity, ...partial } }));
  }

  async function onSave() {
    setBusy("Saving");
    const result = await saveCharity(charity);
    setBusy(null);
    setMessage(result.unverified ? "Saved. The profile needs verifying again because a fact changed." : "Saved.");
    router.refresh();
  }

  async function onScrape() {
    setBusy("Reading the website");
    setMessage(null);
    try {
      const result = await scrapeIntoDraft(charity.websiteUrl);
      patch({
        brandKit: result.brandKit,
        services: mergeServices(charity.services, result.services),
        scrapeNotes: result.notes.join(" "),
      });
      setMessage(result.notes.join(" ") || "Website read. Sort any unsorted lines, then save.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The website could not be read.");
    } finally {
      setBusy(null);
    }
  }

  async function onPdf(file: File) {
    setBusy("Reading the PDF");
    const form = new FormData();
    form.set("file", file);
    try {
      const result = await readAnnualReport(form);
      patch({
        annualExpenditure: result.figures.annualExpenditure ?? charity.annualExpenditure,
        directUsersCount: result.figures.directUsersCount ?? charity.directUsersCount,
        clinicalInteractionsCount: result.figures.clinicalInteractionsCount ?? charity.clinicalInteractionsCount,
        statutoryIncome: result.figures.statutoryIncome ?? charity.statutoryIncome,
        unrestrictedIncome: result.figures.unrestrictedIncome ?? charity.unrestrictedIncome,
        totalIncome: result.figures.totalIncome ?? charity.totalIncome,
        yearLabel: result.figures.yearLabel ?? charity.yearLabel,
        pdfNotes: result.notes.join(" "),
        capacity: { ...charity.capacity, figuresConfirmed: false },
      });
      setMessage(result.notes.join(" ") || "Figures found beside their labels. Check them before you verify.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The PDF could not be read.");
    } finally {
      setBusy(null);
    }
  }

  async function onVerify() {
    setBusy("Verifying");
    await saveCharity(charity);
    const result = await verifyCharity(charity.id);
    setBlockers(result.blockers);
    setBusy(null);
    if (result.ok) {
      setMessage("Truth profile verified. Donor matching is unlocked.");
      router.push(`/charities/${charity.id}/funders`);
      router.refresh();
    }
  }

  return (
    <div className="stack">
      {charity.sample ? (
        <div className="banner">Harbour Light is a fictional example. The story, quote, and audited figures are made up. Do not send this pack.</div>
      ) : null}
      {charity.truthVerifiedAt ? <span className="pill">Verified {new Date(charity.truthVerifiedAt).toLocaleString("en-IE")}</span> : <span className="pill stop">Matching stays locked until you verify</span>}
      {message ? <p className="banner">{message}</p> : null}

      <section className="card stack">
        <p className="kicker">1. Identity</p>
        <div className="fields">
          <label className="span-2">
            Charity name
            <input value={charity.name} onChange={(event) => patch({ name: event.target.value })} />
          </label>
          <label className="span-2">
            Website
            <input value={charity.websiteUrl} placeholder="https://" onChange={(event) => patch({ websiteUrl: event.target.value })} />
          </label>
          <label>
            Charities Regulator RCN
            <input value={charity.rcn} onChange={(event) => patch({ rcn: event.target.value })} />
          </label>
          <label>
            Revenue CHY
            <input value={charity.chy} onChange={(event) => patch({ chy: event.target.value })} />
          </label>
        </div>
        <div className="nav">
          <button className="btn" type="button" disabled={busy !== null || !charity.websiteUrl} onClick={onScrape}>
            {busy === "Reading the website" ? "Reading…" : "Read website and brand"}
          </button>
        </div>
        <div className="nav" style={{ alignItems: "center" }}>
          <span className="swatch" style={{ background: charity.brandKit.primaryHex }} />
          <span className="swatch" style={{ background: charity.brandKit.secondaryHex }} />
          {charity.brandKit.logoUrl ? (
            <img src={charity.brandKit.logoUrl} alt="" style={{ height: 42, width: "auto" }} />
          ) : (
            <span style={{ color: "var(--muted)" }}>No logo found yet</span>
          )}
          <span style={{ color: "var(--muted)", fontSize: 13 }}>{charity.brandKit.primaryHex}</span>
        </div>
      </section>

      <section className="card stack">
        <p className="kicker">2. Audited figures</p>
        <p style={{ margin: 0, color: "var(--muted)" }}>
          Only numbers that sit next to a label are filled from the PDF. If a box stays empty, the report did not state it in a way the parser could see. Do not guess.
        </p>
        <label>
          Annual report PDF
          <input
            type="file"
            accept="application/pdf"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void onPdf(file);
            }}
          />
        </label>
        <div className="fields">
          <NumberField label="Charitable expenditure (€)" value={charity.annualExpenditure} onChange={(annualExpenditure) => patch({ annualExpenditure })} />
          <NumberField label="Direct users supported" value={charity.directUsersCount} onChange={(directUsersCount) => patch({ directUsersCount })} />
          <NumberField label="Clinical interactions" value={charity.clinicalInteractionsCount} onChange={(clinicalInteractionsCount) => patch({ clinicalInteractionsCount })} />
          <label>
            Accounts year
            <input value={charity.yearLabel} onChange={(event) => patch({ yearLabel: event.target.value })} />
          </label>
          <NumberField label="Statutory income (€)" value={charity.statutoryIncome} onChange={(statutoryIncome) => patch({ statutoryIncome })} />
          <NumberField label="Unrestricted income (€)" value={charity.unrestrictedIncome} onChange={(unrestrictedIncome) => patch({ unrestrictedIncome })} />
          <NumberField label="Total income (€)" value={charity.totalIncome} onChange={(totalIncome) => patch({ totalIncome })} />
        </div>
        <p>
          {estimate ?? "Unit math stays out of donor copy until expenditure and direct users are both filled."}
          {charity.annualExpenditure != null ? ` Expenditure on file: ${euro(charity.annualExpenditure)}.` : ""}
          {share != null ? ` Statutory share of total income: ${formatShare(share)}.` : ""}
        </p>
        <label style={{ gridTemplateColumns: "auto 1fr", alignItems: "center" }}>
          <input
            type="checkbox"
            checked={charity.capacity.figuresConfirmed}
            onChange={(event) => patchCapacity({ figuresConfirmed: event.target.checked })}
          />
          I have checked these figures against the audited report, or confirmed the report does not state a missing one.
        </label>
      </section>

      <section className="card stack">
        <p className="kicker">3. Ongoing work and one-off pilots</p>
        <ServiceColumn
          title="Ongoing"
          kind="ongoing"
          services={charity.services}
          onChange={(services) => patch({ services })}
        />
        <ServiceColumn title="One-off or past pilot" kind="one_off" services={charity.services} onChange={(services) => patch({ services })} />
        <ServiceColumn title="Needs a decision" kind="unsorted" services={charity.services} onChange={(services) => patch({ services })} />
        <button
          className="btn-ghost"
          type="button"
          onClick={() =>
            patch({
              services: [
                ...charity.services,
                { id: crypto.randomUUID(), name: "", detail: "", kind: "unsorted" },
              ],
            })
          }
        >
          Add a line
        </button>
      </section>

      <section className="card stack">
        <p className="kicker">4. People, proof, and capacity</p>
        <label>
          Who the charity helps
          <textarea value={charity.capacity.whoWeHelp} onChange={(event) => patchCapacity({ whoWeHelp: event.target.value })} />
        </label>
        <div className="fields">
          <label>
            Sender name
            <input value={charity.capacity.senderName} onChange={(event) => patchCapacity({ senderName: event.target.value })} />
          </label>
          <label>
            Sender role
            <input value={charity.capacity.senderRole} onChange={(event) => patchCapacity({ senderRole: event.target.value })} />
          </label>
          <label>
            Counties, comma separated
            <input
              value={charity.capacity.counties.join(", ")}
              onChange={(event) =>
                patchCapacity({
                  counties: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                })
              }
            />
          </label>
          <label>
            Funding objective
            <select
              value={charity.capacity.fundingObjective}
              onChange={(event) => patchCapacity({ fundingObjective: event.target.value as Charity["capacity"]["fundingObjective"] })}
            >
              <option value="unrestricted_core">Unrestricted core support</option>
              <option value="project_expansion">Project expansion of existing work</option>
            </select>
          </label>
          <NumberField label="Clinical staff" value={charity.capacity.staffClinical} onChange={(staffClinical) => patchCapacity({ staffClinical: staffClinical ?? 0 })} />
          <NumberField label="Non-clinical staff" value={charity.capacity.staffNonClinical} onChange={(staffNonClinical) => patchCapacity({ staffNonClinical: staffNonClinical ?? 0 })} />
          <NumberField label="Volunteers" value={charity.capacity.volunteers} onChange={(volunteers) => patchCapacity({ volunteers: volunteers ?? 0 })} />
          <label>
            Speaker bandwidth
            <select
              value={charity.capacity.speakerBandwidth}
              onChange={(event) => patchCapacity({ speakerBandwidth: event.target.value as Charity["capacity"]["speakerBandwidth"] })}
            >
              <option value="none">None this year</option>
              <option value="limited">Limited, about two online sessions</option>
              <option value="regular">Regular</option>
            </select>
          </label>
        </div>
        <fieldset style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 12 }}>
          <legend>Excluded donor industries</legend>
          <div className="nav">
            {INDUSTRIES.map((industry) => (
              <label key={industry} style={{ gridTemplateColumns: "auto 1fr", alignItems: "center" }}>
                <input
                  type="checkbox"
                  checked={charity.capacity.excludedIndustries.includes(industry)}
                  onChange={(event) => {
                    const next = new Set(charity.capacity.excludedIndustries);
                    if (event.target.checked) next.add(industry);
                    else next.delete(industry);
                    patchCapacity({ excludedIndustries: [...next] });
                  }}
                />
                {industry}
              </label>
            ))}
          </div>
          <label style={{ marginTop: 8, gridTemplateColumns: "auto 1fr", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={charity.capacity.exclusionsConfirmed}
              onChange={(event) => patchCapacity({ exclusionsConfirmed: event.target.checked })}
            />
            These exclusions are confirmed, including if none are ticked.
          </label>
        </fieldset>

        <h3>Team</h3>
        {charity.team.map((person, index) => (
          <div className="fields" key={person.id}>
            <label>
              Name
              <input
                value={person.name}
                onChange={(event) => {
                  const team = [...charity.team];
                  team[index] = { ...person, name: event.target.value };
                  patch({ team });
                }}
              />
            </label>
            <label>
              Role
              <input
                value={person.role}
                onChange={(event) => {
                  const team = [...charity.team];
                  team[index] = { ...person, role: event.target.value };
                  patch({ team });
                }}
              />
            </label>
            <label style={{ gridTemplateColumns: "auto 1fr", alignItems: "center" }}>
              <input
                type="checkbox"
                checked={person.clinical}
                onChange={(event) => {
                  const team = [...charity.team];
                  team[index] = { ...person, clinical: event.target.checked };
                  patch({ team });
                }}
              />
              Clinical role
            </label>
          </div>
        ))}
        <button
          className="btn-ghost"
          type="button"
          onClick={() => patch({ team: [...charity.team, { id: crypto.randomUUID(), name: "", role: "", clinical: false }] })}
        >
          Add a person
        </button>

        <h3>Proof bank</h3>
        {charity.proof.map((item, index) => (
          <div className="stack" key={item.id}>
            <label>
              Title
              <input
                value={item.title}
                onChange={(event) => {
                  const proof = [...charity.proof];
                  proof[index] = { ...item, title: event.target.value };
                  patch({ proof });
                }}
              />
            </label>
            <label>
              Story
              <textarea
                value={item.story}
                onChange={(event) => {
                  const proof = [...charity.proof];
                  proof[index] = { ...item, story: event.target.value };
                  patch({ proof });
                }}
              />
            </label>
            <label>
              Verified quote
              <textarea
                value={item.quote}
                onChange={(event) => {
                  const proof = [...charity.proof];
                  proof[index] = { ...item, quote: event.target.value };
                  patch({ proof });
                }}
              />
            </label>
            <label>
              Attribution
              <input
                value={item.quoteAttribution}
                onChange={(event) => {
                  const proof = [...charity.proof];
                  proof[index] = { ...item, quoteAttribution: event.target.value };
                  patch({ proof });
                }}
              />
            </label>
          </div>
        ))}
        <button
          className="btn-ghost"
          type="button"
          onClick={() =>
            patch({
              proof: [...charity.proof, { id: crypto.randomUUID(), title: "", story: "", quote: "", quoteAttribution: "" }],
            })
          }
        >
          Add a story
        </button>
        <label>
          Awards, one per line. Leave blank rather than invent one.
          <textarea value={charity.awards.join("\n")} onChange={(event) => patch({ awards: event.target.value.split("\n").map((item) => item.trim()).filter(Boolean) })} />
        </label>
      </section>

      <section className="card stack" id="verify">
        <p className="kicker">Verify truth profile</p>
        <p style={{ margin: 0 }}>
          Tick the figures box and the exclusions box, sort every service, and keep at least one real story. Then confirm.
        </p>
        {blockersNow.length ? (
          <ul>
            {blockersNow.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>Ready to verify.</p>
        )}
        {blockers.length ? (
          <ul>
            {blockers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        <div className="nav">
          <button className="btn-ghost" type="button" onClick={onSave} disabled={busy !== null}>
            Save draft
          </button>
          <button className="btn" type="button" onClick={onVerify} disabled={busy !== null || blockersNow.length > 0}>
            {busy === "Verifying" ? "Verifying…" : "Verify truth profile"}
          </button>
        </div>
      </section>
    </div>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: number | null; onChange: (value: number | null) => void }) {
  return (
    <label>
      {label}
      <input
        inputMode="decimal"
        value={value ?? ""}
        onChange={(event) => {
          const raw = event.target.value.replace(/,/g, "").trim();
          if (!raw) onChange(null);
          else if (Number.isFinite(Number(raw))) onChange(Number(raw));
        }}
      />
    </label>
  );
}

function ServiceColumn({
  title,
  kind,
  services,
  onChange,
}: {
  title: string;
  kind: ServiceKind;
  services: Charity["services"];
  onChange: (services: Charity["services"]) => void;
}) {
  const rows = services.filter((service) => service.kind === kind);
  return (
    <div>
      <h3 style={{ marginBottom: 8 }}>{title}</h3>
      {rows.length === 0 ? <p style={{ color: "var(--muted)" }}>None.</p> : null}
      {rows.map((service) => (
        <div key={service.id} className="fields" style={{ marginBottom: 8 }}>
          <label className="span-2">
            Name
            <input
              value={service.name}
              onChange={(event) => onChange(services.map((item) => (item.id === service.id ? { ...item, name: event.target.value } : item)))}
            />
          </label>
          <div className="nav">
            {(["ongoing", "one_off", "unsorted"] as ServiceKind[])
              .filter((next) => next !== kind)
              .map((next) => (
                <button key={next} className="btn-ghost" type="button" onClick={() => onChange(services.map((item) => (item.id === service.id ? { ...item, kind: next } : item)))}>
                  Move to {next === "one_off" ? "one-off" : next}
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function mergeServices(existing: Charity["services"], incoming: Charity["services"]): Charity["services"] {
  const names = new Set(existing.map((service) => service.name.trim().toLowerCase()));
  return [...existing, ...incoming.filter((service) => service.name && !names.has(service.name.trim().toLowerCase()))];
}
