import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/print-button";
import { htmlToText, lintDonorPack } from "@/lib/canon/linter";
import { loadFunders } from "@/lib/funders/load";
import { findProposal, getCharity } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function PrintPage({ params }: { params: Promise<{ id: string; funderId: string }> }) {
  const { id, funderId } = await params;
  const charity = getCharity(id);
  const proposal = findProposal(id, funderId);
  const funder = loadFunders().find((item) => item.id === funderId);
  if (!charity || !proposal || !funder) notFound();
  const report = lintDonorPack({
    emailText: htmlToText(proposal.emailHtml),
    proposalText: htmlToText(proposal.proposalHtml),
    charity,
    seasonal: proposal.seasonal,
  });
  const primary = charity.brandKit.primaryHex || "#1e4a38";
  const secondary = charity.brandKit.secondaryHex || "#8a5a32";
  return (
    <article
      className="shell"
      style={{ ["--brand" as string]: primary, ["--brand-2" as string]: secondary, maxWidth: 820 }}
    >
      <div className="nav no-print">
        <Link href={`/charities/${id}/canvas/${funderId}`} className="btn-ghost">
          Back to the canvas
        </Link>
        <PrintButton disabled={!report.passed} />
      </div>
      {!report.passed ? (
        <p className="banner no-print">Printing stays off until the linter is clear. Fix the flagged lines on the canvas and save.</p>
      ) : null}
      {charity.sample ? <p className="banner">Sample. Not for sending.</p> : null}
      <header style={{ borderTop: `8px solid ${primary}`, paddingTop: 18, display: "flex", justifyContent: "space-between", gap: 16 }}>
        <div>
          <p className="kicker" style={{ color: secondary }}>
            Supported by conversation
          </p>
          <h1 style={{ margin: 0, color: primary }}>{charity.name}</h1>
        </div>
        {charity.brandKit.logoUrl ? (
          <img src={charity.brandKit.logoUrl} alt="" style={{ height: 56, width: "auto" }} />
        ) : null}
      </header>
      <section style={{ marginTop: 24 }}>
        <h2 style={{ color: primary }}>Cover email</h2>
        <div dangerouslySetInnerHTML={{ __html: proposal.emailHtml }} />
      </section>
      <section style={{ marginTop: 28 }}>
        <h2 style={{ color: primary }}>Proposal</h2>
        <div dangerouslySetInnerHTML={{ __html: proposal.proposalHtml }} />
      </section>
    </article>
  );
}
