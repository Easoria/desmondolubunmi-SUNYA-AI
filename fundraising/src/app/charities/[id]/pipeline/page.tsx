import Link from "next/link";
import { notFound } from "next/navigation";
import { moveStage, setObligationDone } from "@/app/actions";
import { Shell } from "@/components/shell";
import { loadFunders } from "@/lib/funders/load";
import { PIPELINE_STAGES } from "@/lib/types";
import { getCharity, obligationsFor, readWorkspace } from "@/lib/store";

export const dynamic = "force-dynamic";

const LABELS: Record<(typeof PIPELINE_STAGES)[number], string> = {
  identified: "Identified",
  warm_intro: "Warm intro",
  sent: "Sent",
  call: "Call",
  funded: "Funded",
  stewardship: "Active stewardship",
};

export default async function PipelinePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const charity = getCharity(id);
  if (!charity) notFound();
  const proposals = readWorkspace().proposals.filter((item) => item.charityId === id);
  const funders = new Map(loadFunders().map((funder) => [funder.id, funder.name]));
  return (
    <Shell
      crumbs={[
        { href: `/charities/${id}`, label: "Truth profile" },
        { href: `/charities/${id}/funders`, label: "Funder radar" },
      ]}
    >
      <p className="kicker">Pipeline</p>
      <h1 style={{ marginTop: 0 }}>{charity.name}</h1>
      {proposals.length === 0 ? (
        <p>
          No packs yet. <Link href={`/charities/${id}/funders`}>Draft one from the radar.</Link>
        </p>
      ) : (
        <div className="board">
          {PIPELINE_STAGES.map((stage) => (
            <section key={stage} className="col">
              <h3>{LABELS[stage]}</h3>
              {proposals
                .filter((proposal) => proposal.stage === stage)
                .map((proposal) => {
                  const obligations = obligationsFor(proposal.id);
                  return (
                    <article key={proposal.id} className="card" style={{ marginBottom: 10, padding: 10 }}>
                      <strong>{funders.get(proposal.funderId) ?? proposal.funderId}</strong>
                      <div style={{ fontSize: 13, color: "var(--muted)" }}>Tier {proposal.selectedTier}</div>
                      <Link href={`/charities/${id}/canvas/${proposal.funderId}`}>Open canvas</Link>
                      <form action={moveStage.bind(null, proposal.id, nextStage(stage))} style={{ marginTop: 8 }}>
                        {stage !== "stewardship" ? (
                          <button className="btn-ghost" type="submit">
                            Move to {LABELS[nextStage(stage)]}
                          </button>
                        ) : null}
                      </form>
                      {obligations.length ? (
                        <ul style={{ paddingLeft: 16 }}>
                          {obligations.map((item) => (
                            <li key={item.id}>
                              <form action={setObligationDone.bind(null, item.id, item.status !== "done")}>
                                <button className="btn-ghost" type="submit" style={{ padding: "4px 8px" }}>
                                  {item.status === "done" ? "Reopen" : "Done"}
                                </button>{" "}
                                {item.dueOn}: {item.title}
                              </form>
                            </li>
                          ))}
                        </ul>
                      ) : stage === "funded" || stage === "stewardship" ? (
                        <p style={{ fontSize: 13 }}>Obligations appear when the deal first moves to funded.</p>
                      ) : null}
                    </article>
                  );
                })}
            </section>
          ))}
        </div>
      )}
    </Shell>
  );
}

function nextStage(stage: (typeof PIPELINE_STAGES)[number]): (typeof PIPELINE_STAGES)[number] {
  const index = PIPELINE_STAGES.indexOf(stage);
  return PIPELINE_STAGES[Math.min(index + 1, PIPELINE_STAGES.length - 1)];
}
