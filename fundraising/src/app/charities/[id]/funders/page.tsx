import Link from "next/link";
import { notFound } from "next/navigation";
import { forceInclude, generatePack } from "@/app/actions";
import { Shell } from "@/components/shell";
import { formatShare, statutoryShare } from "@/lib/canon/unit-math";
import { loadContacts, loadFunders, loadVerificationSources, renderableUrl } from "@/lib/funders/load";
import { matchFunders } from "@/lib/funders/match";
import { getCharity, overridesFor } from "@/lib/store";
import { RecheckButton } from "@/components/recheck-button";

export const dynamic = "force-dynamic";

const ROUTE_LABEL: Record<string, string> = {
  direct_csr: "Direct CSR",
  foundation: "Foundation",
  portal: "Grant portal",
  medical_affairs: "Medical affairs",
  staff_vote_poll: "Staff or customer vote",
};

export default async function FundersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const charity = getCharity(id);
  if (!charity) notFound();
  const verified = Boolean(charity.truthVerifiedAt);
  const rows = verified
    ? matchFunders({
        charity,
        funders: loadFunders(),
        contacts: loadContacts(),
        overrides: overridesFor(id),
      })
    : [];
  const share = statutoryShare(charity);
  const sources = loadVerificationSources();

  async function draft(formData: FormData) {
    "use server";
    await generatePack(id, String(formData.get("funderId")), formData.get("seasonal") === "on");
  }

  return (
    <Shell
      crumbs={[
        { href: `/charities/${id}`, label: "Truth profile" },
        { href: `/charities/${id}/pipeline`, label: "Pipeline" },
      ]}
    >
      <p className="kicker">Funder radar</p>
      <h1 style={{ marginTop: 0 }}>{charity.name}</h1>
      {charity.sample ? <p className="banner">Sample charity. Drafts are for the workspace, not for sending.</p> : null}
      {!verified ? (
        <div className="card stack">
          <h2>Matching is locked</h2>
          <p>Verify the truth profile before any donor is scored or any pack is written.</p>
          <Link className="btn" href={`/charities/${id}#verify`}>
            Go to verification
          </Link>
        </div>
      ) : (
        <div className="stack">
          <p style={{ color: "var(--muted)" }}>
            {share != null
              ? `Statutory income is about ${formatShare(share)} of total income. Frame grants as net-new work or core capacity, not as a replacement for HSE or NOSP sessions.`
              : "Statutory share is not on the profile, so the radar does not assume a core-funding gap."}
          </p>
          <div className="card" style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Funder</th>
                  <th>Score</th>
                  <th>Route</th>
                  <th>Occupied door</th>
                  <th>Co-funding</th>
                  <th>Deadline</th>
                  <th>Contact</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const site = renderableUrl(row.funder.websiteUrl, row.funder.lastHttpStatus);
                  const contact = row.contacts[0];
                  return (
                    <tr key={row.funder.id} style={{ opacity: row.included ? 1 : 0.72 }}>
                      <td>
                        <strong>{row.funder.name}</strong>
                        <div style={{ color: "var(--muted)", marginTop: 4 }}>{row.funder.sector}</div>
                        {site ? (
                          <a href={site}>{site.replace(/^https?:\/\//, "").slice(0, 42)}</a>
                        ) : (
                          <div>No 200-OK link stored</div>
                        )}
                        {row.warnings.slice(0, 2).map((warning) => (
                          <div key={warning} style={{ marginTop: 4 }}>
                            <span className="pill warn">{warning}</span>
                          </div>
                        ))}
                      </td>
                      <td>{row.included ? row.score : "—"}</td>
                      <td>{ROUTE_LABEL[row.funder.decisionRoute]}</td>
                      <td>
                        {row.funder.occupiedBy.length ? (
                          <span className="pill stop">{row.funder.occupiedBy.join(", ")}</span>
                        ) : (
                          "None on file"
                        )}
                      </td>
                      <td style={{ maxWidth: 260 }}>{row.funder.coFundingPlain}</td>
                      <td>
                        {row.funder.deadline ?? "None stored"}
                        <div style={{ color: "var(--muted)" }}>{row.funder.deadlineNote}</div>
                      </td>
                      <td>
                        {contact ? (
                          <>
                            <span className="pill">{contact.confidence}</span>
                            <div>{contact.name || contact.title}</div>
                            {contact.email ? <div>{contact.email}</div> : <div>No email stored</div>}
                          </>
                        ) : (
                          "No contact stored"
                        )}
                        {site ? <RecheckButton url={site} /> : null}
                      </td>
                      <td>
                        {row.included ? (
                          <form action={draft} className="stack">
                            <input type="hidden" name="funderId" value={row.funder.id} />
                            <label style={{ gridTemplateColumns: "auto 1fr", alignItems: "center" }}>
                              <input type="checkbox" name="seasonal" />
                              Seasonal
                            </label>
                            <button className="btn" type="submit">
                              Draft pack
                            </button>
                          </form>
                        ) : row.funder.decisionRoute === "staff_vote_poll" || row.funder.occupiedBy.length > 0 ? (
                          <form action={forceInclude.bind(null, id, row.funder.id, true)}>
                            <button className="btn-ghost" type="submit">
                              Include anyway
                            </button>
                          </form>
                        ) : (
                          <span className="pill stop">Held out</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <section className="card">
            <p className="kicker">Where a contact may be checked</p>
            <ul>
              {sources.map((source) => (
                <li key={source.url}>
                  {source.name}: {source.lastHttpStatus === 200 ? <a href={source.url}>{source.url}</a> : "link hidden until a browser check returns 200"} — {source.note}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </Shell>
  );
}
