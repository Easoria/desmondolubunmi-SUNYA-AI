import Link from "next/link";
import { createBlankCharity, createSampleCharity } from "@/app/actions";
import { Shell } from "@/components/shell";
import { readWorkspace } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const charities = readWorkspace().charities;
  return (
    <Shell>
      <div className="grid-2">
        <section className="stack">
          <p className="kicker">Truth profile first</p>
          <h1 className="serif" style={{ fontSize: "3rem", margin: 0, lineHeight: 1.05 }}>
            A desk for Irish mental health fundraising.
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 18, lineHeight: 1.5 }}>
            Meitheal will not look for a donor, or write a line to one, until you verify the charity’s services, audited
            unit math, exclusions, and capacity. The Irish funder cache is shared, so each charity does not pay for the
            same search again.
          </p>
          <div className="nav">
            <form action={createBlankCharity}>
              <button className="btn" type="submit">
                Start a truth profile
              </button>
            </form>
            <form action={createSampleCharity}>
              <button className="btn-ghost" type="submit">
                Open the fictional example
              </button>
            </form>
          </div>
        </section>
        <aside className="card stack">
          <p className="kicker">How a pack gets written</p>
          <ol style={{ margin: 0, paddingLeft: 18, lineHeight: 1.55, color: "var(--muted)" }}>
            <li>Read the website and the audited PDF. Sort ongoing work from one-off pilots.</li>
            <li>You verify the profile. Matching stays locked until then.</li>
            <li>The radar hides staff-vote polls, occupied doors, and excluded industries.</li>
            <li>The canvas is editable. A linter checks jargon, guarantees, and guessed emails.</li>
            <li>Moving a deal to funded creates the stewardship dates.</li>
          </ol>
        </aside>
      </div>
      <section className="stack" style={{ marginTop: 28 }}>
        <h2>Charities</h2>
        {charities.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>None yet. The example charity is fictional and labelled on every screen.</p>
        ) : (
          <div className="stack">
            {charities.map((charity) => (
              <Link key={charity.id} href={`/charities/${charity.id}`} className="card" style={{ textDecoration: "none" }}>
                <strong className="serif" style={{ fontSize: 22 }}>
                  {charity.name || "Untitled charity"}
                </strong>
                <div className="nav" style={{ marginTop: 8 }}>
                  {charity.sample ? <span className="pill warn">Sample, do not send</span> : null}
                  {charity.truthVerifiedAt ? <span className="pill">Truth profile verified</span> : <span className="pill stop">Matching locked</span>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </Shell>
  );
}
