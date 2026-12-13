import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { TruthProfile } from "@/components/truth-profile";
import { getCharity } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function CharityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const charity = getCharity(id);
  if (!charity) notFound();
  return (
    <Shell
      crumbs={[
        { href: `/charities/${id}/funders`, label: "Funder radar" },
        { href: `/charities/${id}/pipeline`, label: "Pipeline" },
      ]}
    >
      <p className="kicker">Truth profile</p>
      <h1 style={{ marginTop: 0 }}>{charity.name || "New charity"}</h1>
      <TruthProfile initial={charity} />
    </Shell>
  );
}
