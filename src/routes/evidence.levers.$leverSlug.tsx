import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import {
  BoldMarkedText,
  FindingBlock,
  ReferenceList,
} from "@/components/evidence/CitedText";
import { getEvidenceMechanism } from "@/data/evidence";
import { getLeverBySlug } from "@/data/levers";
import { getLeverEvidencePage } from "@/data/what-matters-most";
import { buildArticleSchema, buildBreadcrumbSchema, buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/evidence/levers/$leverSlug")({
  loader: ({ params }) => {
    const lever = getLeverBySlug(params.leverSlug);
    const page = getLeverEvidencePage(params.leverSlug);
    if (!lever || !page) throw notFound();
    return { lever, page };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const { page, lever } = loaderData;
    const path = `/evidence/levers/${params.leverSlug}`;
    const description = `What the research shows for ${lever.name} — and where it stops.`;
    return {
      ...buildSeoHead({
        title: `${page.title} — what the evidence shows | Sunya`,
        description,
        path,
        ogType: "article",
        imageKind: "core",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildArticleSchema({
              headline: `${page.title} — what the evidence shows`,
              description,
              sectionName: "Evidence",
              path,
            }),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Evidence", path: "/evidence" },
              { name: "Levers", path: "/what-matters-most" },
              { name: page.title, path },
            ]),
          ),
        },
      ],
    };
  },
  component: LeverEvidencePage,
  notFoundComponent: () => (
    <div className="min-h-screen bg-[#0a1628] text-white">
      <Nav />
      <div className="flex min-h-[60vh] items-center justify-center px-6 text-center">
        <div>
          <h1 className="display text-4xl">Lever evidence not found</h1>
          <Link to="/what-matters-most" className="mt-6 inline-flex text-[#7ec8e3]">
            ← What Matters Most
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  ),
});

function LeverEvidencePage() {
  const { page, lever } = Route.useLoaderData();
  const mechanisms = page.mechanismSlugs
    .map((slug) => getEvidenceMechanism(slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m && m.status === "complete"));
  const idPrefix = `lever-${lever.slug}-fn`;

  return (
    <div className="min-h-screen bg-[#0a1628] text-white">
      <Nav />
      <Breadcrumb />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-10">
        <p className="mb-8 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link to="/what-matters-most" className="text-[#7ec8e3] transition hover:text-white">
            ← What Matters Most
          </Link>
          <Link
            to="/practices/$leverSlug"
            params={{ leverSlug: lever.slug }}
            className="text-[#7ec8e3] transition hover:text-white"
          >
            {lever.name} practices →
          </Link>
        </p>

        <header className="prose-article evidence-prose">
          <div className="label-eyebrow">Lever evidence</div>
          <h1 className="display mt-3 text-3xl text-white sm:text-5xl">
            {page.title} — what the evidence shows
          </h1>
          <div className="mt-6 space-y-3 text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            <p>
              <BoldMarkedText text={page.researchStrength} />
            </p>
            <p>
              <BoldMarkedText text={page.traditionalConvergence} />
            </p>
          </div>
        </header>

        <section className="mt-12 space-y-5">
          <h2 className="display text-2xl text-white">What it has been shown to do</h2>
          <div className="space-y-5">
            {page.shownToDo.map((finding) => (
              <FindingBlock
                key={finding.claim.slice(0, 48)}
                claim={finding.claim}
                apparatus={finding.apparatus}
                idPrefix={idPrefix}
              />
            ))}
          </div>
        </section>

        <section className="mt-12 space-y-5">
          <h2 className="display text-2xl text-white">Whether it survives a fair test</h2>
          <p className="text-sm text-[#9fb9cc]">
            For what a fair comparison means on this site, see{" "}
            <Link
              to="/what-matters-most"
              className="text-[#7ec8e3] underline decoration-[#7ec8e3]/35 underline-offset-2 hover:text-white"
            >
              How to read a result like this
            </Link>{" "}
            on What Matters Most.
          </p>
          <div className="space-y-5">
            {page.fairTest.map((finding) => (
              <FindingBlock
                key={finding.claim.slice(0, 48)}
                claim={finding.claim}
                apparatus={finding.apparatus}
                idPrefix={idPrefix}
              />
            ))}
          </div>
        </section>

        <section className="mt-12 space-y-5">
          <h2 className="display text-2xl text-white">What it has not been shown to do</h2>
          <div className="space-y-5">
            {page.notShown.map((finding) => (
              <FindingBlock
                key={finding.claim.slice(0, 48)}
                claim={finding.claim}
                apparatus={finding.apparatus}
                idPrefix={idPrefix}
              />
            ))}
          </div>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="display text-2xl text-white">Where it sits</h2>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            {page.whereItSits}
          </p>
        </section>

        {mechanisms.length ? (
          <section className="mt-12 space-y-4">
            <h2 className="display text-2xl text-white">The mechanisms underneath</h2>
            <ul className="space-y-2">
              {mechanisms.map((mechanism) => (
                <li key={mechanism.slug}>
                  <Link
                    to="/evidence/$slug"
                    params={{ slug: mechanism.slug }}
                    className="text-[#7ec8e3] underline decoration-[#7ec8e3]/35 underline-offset-2 transition hover:text-white"
                  >
                    {mechanism.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <ReferenceList references={page.references} idPrefix={idPrefix} />
      </main>
      <Footer />
    </div>
  );
}
