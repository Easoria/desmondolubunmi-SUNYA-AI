import { Link, createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { GonePage } from "@/components/site/GonePage";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { EmailCapture } from "@/components/site/EmailCapture";
import { Starfield } from "@/components/Starfield";
import {
  getAllLeverPractices,
  getLeverBySlug,
  getLeversInOrder,
  getPracticeBySlug,
} from "@/data/levers";
import type { LeverSlug } from "@/data/levers";
import { goneResponse } from "@/lib/gone";
import { getPracticeSlugRedirect } from "@/lib/practice-slug-redirects";
import { isRetiredPractice } from "@/lib/retired-practices";
import { formatNarrativeParagraphs, formatProtocolStepLayout } from "@/lib/practice-text-format";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPracticeMetaDescription,
  buildPracticeMetaTitle,
  buildSeoHead,
  canonicalUrl,
  parseDurationToIso,
} from "@/lib/seo";
import { FAMILY_STATE_COLOUR, getWhatItsForTags, TAGGABLE_LEVER_SLUGS, toPublicLever, toPublicPractice } from "@/lib/family-labels";
import { problemTagLinkState, rememberProblemBackOrigin } from "@/lib/problem-back";
import {
  getPracticeEvidence,
  type PracticeMechanismLink,
} from "@/data/evidence/practice-mechanism-map";

const NOTHING_FOUND_NOTE =
  "no supporting research found; this practice is carried on tradition and your own trial";

function honestyNoteFor(link: PracticeMechanismLink): string | null {
  if (link.honesty === "custom") return link.honestyText ?? null;
  if (link.honesty === "nothing-found") return NOTHING_FOUND_NOTE;
  return null;
}

function PracticeEvidenceLine({
  leverSlug,
  practiceSlug,
}: {
  leverSlug: string;
  practiceSlug: string;
}) {
  const mapping = getPracticeEvidence(leverSlug, practiceSlug);
  if (!mapping) return null;

  if (!mapping.mechanisms) {
    return (
      <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-[#b8d4e8]/85">
        <span className="font-medium text-white">Evidence</span>
        <span aria-hidden> · </span>
        <em>{mapping.orphanNote ?? NOTHING_FOUND_NOTE}</em>
      </p>
    );
  }

  const rowHonesty = mapping.mechanisms.map(honestyNoteFor).find(Boolean) ?? null;

  return (
    <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-[#b8d4e8]/85">
      <span className="font-medium text-white">Evidence</span>
      {mapping.mechanisms.map((link) => {
        const linkHonesty = honestyNoteFor(link);
        const showQualifier = Boolean(link.qualifier) && !linkHonesty && !rowHonesty;
        return (
          <span key={link.slug}>
            <span aria-hidden> · </span>
            <Link
              to="/evidence/$slug"
              params={{ slug: link.slug }}
              className="text-[#7ec8e3] underline decoration-[#7ec8e3]/35 underline-offset-2 transition hover:text-white hover:decoration-white/50"
            >
              {link.name}
            </Link>
            {showQualifier ? (
              <>
                <span aria-hidden> — </span>
                <em>{link.qualifier}</em>
              </>
            ) : null}
          </span>
        );
      })}
      {rowHonesty ? (
        <>
          <span aria-hidden> — </span>
          <em>{rowHonesty}</em>
        </>
      ) : null}
    </p>
  );
}

async function handlePracticeSpecialResponse(
  leverSlug: string,
  practiceSlug: string,
  next: () => Promise<unknown> | unknown,
) {
  const slugRedirect = getPracticeSlugRedirect(leverSlug, practiceSlug);
  if (slugRedirect) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: `/practices/${slugRedirect.leverSlug}/${slugRedirect.practiceSlug}`,
      },
    });
  }
  if (isRetiredPractice(leverSlug, practiceSlug)) {
    return goneResponse();
  }
  return next();
}

const CROSS_LEVER_RELATED: Record<string, { leverSlug: LeverSlug; practiceSlug: string }[]> = {
  "breath/4-7-8-breathing": [{ leverSlug: "sleep", practiceSlug: "the-wind-down-hour" }],
  "mind/facing-things-on-purpose": [
    { leverSlug: "heart", practiceSlug: "emotional-presence" },
  ],
  "mind/deciding-in-advance": [
    { leverSlug: "sustenance", practiceSlug: "right-livelihood" },
  ],
  "mind/bringing-on-the-sensation": [
    { leverSlug: "awareness", practiceSlug: "reading-your-vital-state" },
    { leverSlug: "breath", practiceSlug: "coherent-breathing" },
  ],
  "conservation/stopping-what-harms-you": [
    { leverSlug: "mind", practiceSlug: "deciding-in-advance" },
  ],
  "awareness/reading-your-vital-state": [
    { leverSlug: "mind", practiceSlug: "bringing-on-the-sensation" },
  ],
  "awareness/looking-at-death": [
    { leverSlug: "mind", practiceSlug: "facing-things-on-purpose" },
  ],
};
const DUPLICATE_PRACTICE_NAMES = new Set(
  Object.entries(
    getLeversInOrder()
      .flatMap((lever) => getAllLeverPractices(lever))
      .reduce<Record<string, number>>((counts, practice) => {
        counts[practice.name] = (counts[practice.name] ?? 0) + 1;
        return counts;
      }, {}),
  )
    .filter(([, count]) => count > 1)
    .map(([name]) => name),
);

export const Route = createFileRoute("/practices/$leverSlug/$practiceSlug")({
  server: {
    handlers: {
      // Must call next() for live practices — returning undefined 500s the page
      // (broke every practice detail URL after the SPEC 40/41 redirect handlers).
      GET: async ({ next, params }) =>
        handlePracticeSpecialResponse(params.leverSlug, params.practiceSlug, next),
    },
  },
  loader: ({ params }) => {
    const slugRedirect = getPracticeSlugRedirect(params.leverSlug, params.practiceSlug);
    if (slugRedirect) {
      throw redirect({
        to: "/practices/$leverSlug/$practiceSlug",
        params: {
          leverSlug: slugRedirect.leverSlug,
          practiceSlug: slugRedirect.practiceSlug,
        },
        statusCode: 301,
      });
    }
    if (isRetiredPractice(params.leverSlug, params.practiceSlug)) {
      return { retired: true as const };
    }
    const lever = getLeverBySlug(params.leverSlug);
    if (!lever) throw notFound();
    const practice = getPracticeBySlug(lever, params.practiceSlug);
    if (!practice) throw notFound();
    const whatItsFor = TAGGABLE_LEVER_SLUGS.has(lever.slug)
      ? getWhatItsForTags(practice.families)
      : [];
    return {
      retired: false as const,
      lever: toPublicLever(lever),
      practice: toPublicPractice(practice),
      whatItsFor,
      showLeverQualifier: DUPLICATE_PRACTICE_NAMES.has(practice.name),
    };
  },
  component: PracticeDetailRoute,
  head: ({ loaderData }) => {
    if (!loaderData || loaderData.retired || !loaderData.lever || !loaderData.practice) return {};
    const { lever, practice } = loaderData;
    const title = buildPracticeMetaTitle(practice, {
      includeLeverName: DUPLICATE_PRACTICE_NAMES.has(practice.name),
      leverName: lever.name,
    });
    const description = buildPracticeMetaDescription(practice);
    const path = `/practices/${lever.slug}/${practice.slug}`;
    const totalTime = parseDurationToIso(practice.duration);
    const howTo =
      practice.protocol && practice.protocol.length > 0
        ? {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: practice.name,
            description: practice.essence ?? description,
            ...(totalTime ? { totalTime } : {}),
            step: practice.protocol.map((step, index) => {
              const parsed = splitProtocolLeadIn(step.text);
              return {
                "@type": "HowToStep",
                position: index + 1,
                // Body only — lead-in phrases are UI chrome, not the instruction.
                text: parsed?.rest ?? step.text,
              };
            }),
          }
        : null;
    const articleSchema = buildArticleSchema({
      headline: title,
      description,
      sectionName: lever.name,
      path,
      imageUrl: canonicalUrl("/og/practice.jpg"),
    });
    const breadcrumbSchema = buildBreadcrumbSchema([
      { name: "Practices", path: "/practices" },
      { name: lever.name, path: `/practices/${lever.slug}` },
      { name: practice.name, path },
    ]);

    return {
      ...buildSeoHead({
        title,
        description,
        path,
        ogType: "article",
        imageKind: "practice",
      }),
      scripts: [
        ...(howTo
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify(howTo),
              },
            ]
          : []),
        {
          type: "application/ld+json",
          children: JSON.stringify(articleSchema),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbSchema),
        },
      ],
    };
  },
});

function splitProtocolLeadIn(text: string) {
  const match = text.match(/^([A-Za-z0-9][A-Za-z0-9'’()\-\/&, —–]{1,84})(:)\s+(.+)$/);
  if (!match) return null;
  return {
    leadIn: match[1].trim(),
    punctuation: match[2],
    rest: match[3].trim(),
  };
}

const PROTOCOL_LINK_CLASS =
  "text-[#7ec8e3] underline decoration-[#7ec8e3]/35 underline-offset-2 transition hover:text-white hover:decoration-white/50";

/** Render markdown-style [label](/path) links inside protocol copy. */
function renderLinkedPlainText(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) {
      return <span key={index}>{part}</span>;
    }

    const [, label, href] = match;
    const practiceMatch = href.match(/^\/practices\/([^/]+)\/([^/]+)\/?$/);
    if (practiceMatch) {
      return (
        <Link
          key={index}
          to="/practices/$leverSlug/$practiceSlug"
          params={{ leverSlug: practiceMatch[1], practiceSlug: practiceMatch[2] }}
          className={PROTOCOL_LINK_CLASS}
        >
          {label}
        </Link>
      );
    }

    const leverMatch = href.match(/^\/practices\/([^/]+)\/?$/);
    if (leverMatch) {
      return (
        <Link
          key={index}
          to="/practices/$leverSlug"
          params={{ leverSlug: leverMatch[1] }}
          className={PROTOCOL_LINK_CLASS}
        >
          {label}
        </Link>
      );
    }

    return (
      <a key={index} href={href} className={PROTOCOL_LINK_CLASS}>
        {label}
      </a>
    );
  });
}

function renderProtocolText(text: string) {
  const parsed = splitProtocolLeadIn(text);
  if (!parsed) return renderLinkedPlainText(text);

  return (
    <>
      <span className="font-semibold text-[#9ddcf2]">
        {parsed.leadIn}
        {parsed.punctuation}
      </span>{" "}
      {renderLinkedPlainText(parsed.rest)}
    </>
  );
}

/** Minimal **bold** support for caution paragraphs. */
function renderInlineMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

function PracticeDetailRoute() {
  const data = Route.useLoaderData();
  if (data.retired) {
    return <GonePage title="This practice has been removed" />;
  }
  return <PracticeDetailPage />;
}

function PracticeDetailPage() {
  const data = Route.useLoaderData();
  if (data.retired) return null;
  const { lever, practice, whatItsFor, showLeverQualifier } = data;
  const sameLeverRelated = practice.relatedPractices
    .map((slug) => {
      const entry = getPracticeBySlug(lever, slug);
      if (!entry) return null;
      return {
        leverSlug: lever.slug,
        leverName: lever.name,
        practiceSlug: entry.slug,
        name: entry.name,
        showLever: DUPLICATE_PRACTICE_NAMES.has(entry.name),
      };
    })
    .filter(
      (
        entry,
      ): entry is {
        leverSlug: string;
        leverName: string;
        practiceSlug: string;
        name: string;
        showLever: boolean;
      } => !!entry,
    );
  const crossLeverRelated = (CROSS_LEVER_RELATED[`${lever.slug}/${practice.slug}`] ?? [])
    .map(({ leverSlug, practiceSlug }) => {
      const relatedLever = getLeverBySlug(leverSlug);
      if (!relatedLever) return null;
      const relatedPractice = getPracticeBySlug(relatedLever, practiceSlug);
      if (!relatedPractice) return null;
      return {
        leverSlug: relatedLever.slug,
        leverName: relatedLever.name,
        practiceSlug: relatedPractice.slug,
        name: relatedPractice.name,
        showLever: DUPLICATE_PRACTICE_NAMES.has(relatedPractice.name),
      };
    })
    .filter(
      (
        entry,
      ): entry is {
        leverSlug: string;
        leverName: string;
        practiceSlug: string;
        name: string;
        showLever: boolean;
      } => !!entry,
    );
  const related = [...sameLeverRelated, ...crossLeverRelated].filter(
    (entry, index, all) =>
      all.findIndex(
        (candidate) =>
          candidate.leverSlug === entry.leverSlug && candidate.practiceSlug === entry.practiceSlug,
      ) === index,
  );
  const essenceParagraphs = practice.essence
    ? formatNarrativeParagraphs([practice.essence], {
        minSentencesForSplit: 4,
        minCharsForSplit: 420,
        maxChunkChars: 360,
      })
    : [];
  const mechanismParagraphs = practice.mechanism
    ? formatNarrativeParagraphs(practice.mechanism, {
        minSentencesForSplit: 4,
        minCharsForSplit: 420,
        maxChunkChars: 360,
      })
    : [];

  return (
    <div className="min-h-screen bg-[#0a1628] text-white">
      <Nav />
      <section className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32">
        <Starfield density={0.28} />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#b8d4e8]/80">
            <Link to="/practices" className="hover:text-white">
              Practices
            </Link>
            <span>/</span>
            <Link to="/practices/$leverSlug" params={{ leverSlug: lever.slug }} className="hover:text-white">
              {lever.name}
            </Link>
          </div>

          <div className="mt-6 max-w-[72ch]">
            <h1 className="display text-3xl text-white sm:text-5xl">{practice.name}</h1>
            {showLeverQualifier ? (
              <p className="mt-2 text-sm font-medium tracking-wide text-[#7ec8e3]">
                {lever.name} practice
              </p>
            ) : null}
            {practice.sanskritName ? (
              <p className="mt-2 text-sm italic text-[#b8d4e8]/85">{practice.sanskritName}</p>
            ) : null}
            {practice.subtitle ? (
              <p className="mt-3 text-sm text-[#7ec8e3]/90">{practice.subtitle}</p>
            ) : null}
            {whatItsFor.length > 0 || practice.duration ? (
            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[#b8d4e8]/70 sm:text-xs sm:tracking-[0.2em]">
              {whatItsFor.length > 0 ? (
                <>
                  {whatItsFor.map((tag, index) => (
                    <span key={tag.slug} className="inline-flex items-center gap-2 normal-case tracking-normal">
                      {index > 0 ? <span className="uppercase tracking-[0.14em] sm:tracking-[0.2em]">·</span> : null}
                      <Link
                        to="/problems/$slug"
                        params={{ slug: tag.slug }}
                        state={problemTagLinkState(practice.name, lever.slug, practice.slug) as never}
                        onClick={() =>
                          rememberProblemBackOrigin({
                            name: practice.name,
                            path: `/practices/${lever.slug}/${practice.slug}`,
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-[11px] normal-case tracking-normal text-[#d5e6f2] transition hover:text-white sm:text-xs"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: FAMILY_STATE_COLOUR[tag.state] }}
                          aria-hidden
                        />
                        <span
                          className="border-b border-transparent pb-px"
                          style={{ borderBottomColor: `${FAMILY_STATE_COLOUR[tag.state]}66` }}
                        >
                          {tag.label}
                        </span>
                      </Link>
                    </span>
                  ))}
                </>
              ) : null}
              {practice.duration ? (
                <>
                  {whatItsFor.length > 0 ? <span aria-hidden>·</span> : null}
                  <span>{practice.duration}</span>
                </>
              ) : null}
            </div>
            ) : null}
            <PracticeEvidenceLine leverSlug={lever.slug} practiceSlug={practice.slug} />
            <p className="mt-3 text-xs text-[#b8d4e8]/70">
              Written by{" "}
              <Link to="/about" className="underline decoration-[#7ec8e3]/45 underline-offset-2 hover:text-white">
                Desmond Olubunmi
              </Link>
            </p>
          </div>

          {practice.notes?.map((note, index) => {
            const noteParagraphs = formatNarrativeParagraphs([note], {
              minSentencesForSplit: 4,
              minCharsForSplit: 420,
              maxChunkChars: 360,
            });

            return (
              <div
                key={index}
                className="mt-6 max-w-[72ch] space-y-3 rounded-2xl border border-[#dcb48d]/35 bg-[#dcb48d]/8 px-4 py-3 text-sm italic leading-relaxed text-[#f2decb]"
              >
                {noteParagraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </div>
            );
          })}

          {essenceParagraphs.length ? (
            <section className="mt-8 max-w-[72ch]">
              <h2 className="label-eyebrow">Essence</h2>
              <div className="mt-3 space-y-4 text-[15px] leading-7 text-[#b8d4e8] sm:text-base">
                {essenceParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ) : null}

          {mechanismParagraphs.length ? (
            <section className="mt-9 max-w-[72ch]">
              <h2 className="label-eyebrow">Mechanism</h2>
              <div className="mt-3 space-y-5 text-[15px] leading-7 text-[#b8d4e8] sm:text-base">
                {mechanismParagraphs.map((paragraph, index) => (
                  <p key={index}>{renderLinkedPlainText(paragraph)}</p>
                ))}
              </div>
            </section>
          ) : null}

          {practice.protocol?.length ? (
            <section className="mt-10 max-w-[72ch]">
              <h2 className="display text-2xl text-white">Protocol</h2>
              <div className="glass-card mt-4 rounded-2xl border border-[#7ec8e3]/35 bg-[#7ec8e3]/[0.09] p-4 text-[15px] leading-7 text-[#f2f9fe] sm:p-5 sm:text-base">
                <div className="space-y-5">
                  {practice.protocol.map((step, index) => {
                    const layout = formatProtocolStepLayout(step.text);
                    // Prefer bullets over auto-numbering — step order is clear from sequence.
                    const listKind =
                      layout.kind === "ordered-list" ? "unordered-list" : layout.kind;

                    return (
                      <div key={index} className="space-y-3">
                        {listKind === "paragraphs" ? (
                          <div className="space-y-3">
                            {layout.items.map((paragraph, paragraphIndex) => (
                              <p key={paragraphIndex} className="whitespace-pre-line">
                                {renderProtocolText(paragraph)}
                              </p>
                            ))}
                          </div>
                        ) : (
                          <ul className="space-y-2 pl-5">
                            {layout.items.map((item, itemIndex) => (
                              <li key={itemIndex} className="list-disc marker:text-[#7ec8e3]">
                                {renderProtocolText(item)}
                              </li>
                            ))}
                          </ul>
                        )}
                        {step.emphasis ? (
                          <em className="block text-[#b8d4e8]/90">{step.emphasis}</em>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ) : null}

          {practice.beforeYouStart?.length ? (
            <section className="mt-10 max-w-[72ch]">
              <h2 className="display text-2xl text-white">Before you start</h2>
              <div className="mt-4 space-y-5 text-[15px] leading-7 text-[#b8d4e8] sm:text-base">
                {practice.beforeYouStart.map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {renderInlineMarkdown(paragraph)}
                  </p>
                ))}
              </div>
            </section>
          ) : null}

          {lever.slug === "sleep" ? (
            <p className="mt-6 max-w-[72ch] text-sm text-[#b8d4e8]/80">
              Desmond has written more extensively on sleep in{" "}
              <a
                href="https://amzn.eu/d/0bzw0W4k"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#7ec8e3]/45 underline-offset-2 hover:text-white"
              >
                The Sleep Rhythm Reset, an Amazon #1 bestseller in its category.
              </a>
            </p>
          ) : null}

          {related.length ? (
            <section className="mt-12 max-w-[72ch]">
              <h2 className="label-eyebrow">Related practices</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={`${item.leverSlug}/${item.practiceSlug}`}
                    to="/practices/$leverSlug/$practiceSlug"
                    params={{ leverSlug: item.leverSlug, practiceSlug: item.practiceSlug }}
                    className="glass-card rounded-2xl border border-white/10 px-4 py-3 text-sm text-[#b8d4e8] hover:border-[#7ec8e3]/45 hover:text-white"
                  >
                    <span className="block text-white">{item.name}</span>
                    {item.showLever ? (
                      <span className="mt-1 block text-xs text-[#7ec8e3]/85">{item.leverName}</span>
                    ) : null}
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {/* Section break: practice content above; onward actions below. */}
          <div
            className="my-20 max-w-[72ch] border-t border-[#7ec8e3]/25"
            aria-hidden="true"
          />

          <div className="max-w-[72ch]">
            <EmailCapture variant="practice" />
            <p className="mt-8 text-sm leading-relaxed text-[#b8d4e8]/85">
              Not sure this is the right practice for you?{" "}
              <Link
                to="/problems"
                className="text-[#7ec8e3] underline decoration-[#7ec8e3]/35 underline-offset-2 transition hover:text-white hover:decoration-white/50"
              >
                Start from what you&apos;re experiencing
              </Link>
              , or come to a{" "}
              <Link to="/gatherings" className="transition hover:text-white">
                gathering →
              </Link>
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
