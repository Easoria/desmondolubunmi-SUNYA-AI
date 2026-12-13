import { notFound } from "next/navigation";
import { CanvasDesk } from "@/components/canvas-desk";
import { Shell } from "@/components/shell";
import { htmlToText, lintDonorPack } from "@/lib/canon/linter";
import { loadFunders } from "@/lib/funders/load";
import { findProposal, getCharity } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function CanvasPage({ params }: { params: Promise<{ id: string; funderId: string }> }) {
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
  return (
    <Shell
      crumbs={[
        { href: `/charities/${id}`, label: "Truth profile" },
        { href: `/charities/${id}/funders`, label: "Funder radar" },
        { href: `/charities/${id}/pipeline`, label: "Pipeline" },
      ]}
    >
      <p className="kicker">Editable canvas</p>
      <h1 style={{ marginTop: 0 }}>
        {charity.name} and {funder.name}
      </h1>
      <CanvasDesk proposal={proposal} funderName={funder.name} initialReport={report} sample={charity.sample} />
    </Shell>
  );
}
