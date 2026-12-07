import { useMemo, useState, type ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { getLeversInOrder, type LeverSlug } from "@/data/levers";
import { ReferenceList } from "@/components/evidence/CitedText";
import {
  FAILURE_PATTERNS,
  FINDING_GRID,
  OUTCOMES,
  WHAT_MATTERS_MOST,
  WHAT_MATTERS_REFERENCES,
  countFilledCells,
} from "@/data/what-matters-most";
import type { WhatMattersTabId } from "@/data/what-matters-most";
import { buildArticleSchema, buildBreadcrumbSchema, buildSeoHead } from "@/lib/seo";

/** Superscript footnote marker linking to the page reference list. */
function Fn({ n }: { n: number }) {
  return (
    <sup>
      <a
        href={`#fn-${n}`}
        className="text-[#7ec8e3] no-underline hover:text-white"
        aria-label={`Reference ${n}`}
      >
        {n}
      </a>
    </sup>
  );
}

const TABS: Array<{ id: WhatMattersTabId; label: string }> = [
  { id: "what-matters", label: "What matters" },
  { id: "the-evidence", label: "The evidence" },
  { id: "the-sequence", label: "The sequence" },
  { id: "lever-map", label: "Lever map" },
  { id: "safety", label: "Safety" },
];

const EXTERNAL: LeverSlug[] = [
  "sustenance",
  "sleep",
  "nutrition",
  "connection",
  "nature",
  "environment",
];

const INTERNAL: LeverSlug[] = [
  "conservation",
  "breath",
  "movement",
  "mind",
  "sound",
  "heart",
  "awareness",
];

export const Route = createFileRoute("/what-matters-most")({
  head: () => ({
    ...buildSeoHead({
      title: `${WHAT_MATTERS_MOST.title} | Sunya`,
      description: WHAT_MATTERS_MOST.description,
      path: "/what-matters-most",
      ogType: "article",
      imageKind: "core",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildArticleSchema({
            headline: WHAT_MATTERS_MOST.title,
            description: WHAT_MATTERS_MOST.description,
            sectionName: "Evidence",
            path: "/what-matters-most",
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbSchema([
            { name: "What Matters Most", path: "/what-matters-most" },
          ]),
        ),
      },
    ],
  }),
  component: WhatMattersMostPage,
});

function WhatMattersMostPage() {
  const [tab, setTab] = useState<WhatMattersTabId>("what-matters");
  const levers = getLeversInOrder();
  const bySlug = useMemo(
    () => Object.fromEntries(levers.map((lever) => [lever.slug, lever])),
    [levers],
  );
  const { filled, total } = countFilledCells();
  const empty = total - filled;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07101c] text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(ellipse_at_top,_rgba(126,200,227,0.14)_0%,_transparent_55%)]"
        aria-hidden
      />
      <Nav />
      <Breadcrumb />

      <main className="relative mx-auto max-w-3xl px-5 pb-24 pt-10 sm:px-6">
        <header className="text-center">
          <div className="label-eyebrow">The spine of the evidence</div>
          <h1 className="display mt-4 text-3xl leading-tight text-white sm:text-5xl">
            {WHAT_MATTERS_MOST.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[#d2e4f0] sm:text-base sm:leading-8">
            {WHAT_MATTERS_MOST.subtitle}
          </p>
        </header>

        <nav
          aria-label="Sections"
          className="sticky top-[4.25rem] z-20 -mx-1 mt-10 overflow-x-auto px-1 py-2 backdrop-blur-md"
        >
          <div className="flex min-w-max items-center justify-center gap-2">
            {TABS.map((item) => {
              const active = item.id === tab;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={
                    active
                      ? "rounded-full border border-[#7ec8e3]/55 bg-[#7ec8e3]/15 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white"
                      : "rounded-full border border-white/10 bg-[#07101c]/85 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#b8d4e8] transition hover:border-[#7ec8e3]/45 hover:text-white"
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="mt-12">
          {tab === "what-matters" ? (
            <WhatMattersTab bySlug={bySlug} />
          ) : null}
          {tab === "the-evidence" ? (
            <EvidenceTab empty={empty} total={total} />
          ) : null}
          {tab === "the-sequence" ? <SequenceTab /> : null}
          {tab === "lever-map" ? <LeverMapTab levers={levers} /> : null}
          {tab === "safety" ? <SafetyTab /> : null}
        </div>

        <ReferenceList references={WHAT_MATTERS_REFERENCES} idPrefix="fn" />
      </main>
      <Footer />
    </div>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-5 text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="display text-2xl text-white sm:text-3xl">{children}</h2>;
}

function Apparatus({ children }: { children: ReactNode }) {
  return <p className="text-[0.85rem] italic leading-6 text-[#9fb9cc]">{children}</p>;
}

function WhatMattersTab({
  bySlug,
}: {
  bySlug: Record<string, { name: string; slug: string }>;
}) {
  return (
    <div className="space-y-14">
      <section className="space-y-6">
        <SectionTitle>Conditions and capacities</SectionTitle>
        <Prose>
          <p>
            <strong className="font-semibold text-white">
              Six of these are conditions you need. Seven are capacities you have.
            </strong>
          </p>
          <p>
            Locked in a room with nothing, you could still breathe, move, make sound, and work with
            your attention, your thoughts and your feelings. You could not make money, find people,
            grow food, get sunlight or change the air.
          </p>
          <p>The difference shows up in what happens when something goes missing.</p>
          <p>
            Go without sleep and hallucinations start somewhere between the second and fourth day.
            <Fn n={1} />
          </p>
          <p>
            Go without enough food and the damage outlasts the recovery. In the most careful study
            ever done on human starvation, men who had regained all their lost weight were still
            preoccupied with food, and still low in mood, long afterwards.
            <Fn n={2} />
          </p>
          <p>
            Go without other people and it shortens your life. The largest review of the question
            put the risk of having weak social ties at roughly the same level as smoking, and higher
            than being obese.
            <Fn n={3} />
          </p>
          <p>
            There is nothing equivalent on the other side. Nobody has ever been harmed by a lack of
            chanting.
          </p>
          <p>
            <strong className="font-semibold text-white">So the six come first.</strong> Not because
            they work better. Because when one of them is missing, nothing else holds.
          </p>
          <p>
            That is the general case. Yours depends on which one is actually missing — and usually
            it is one, not six.
          </p>
        </Prose>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="label-eyebrow">Conditions</p>
            <ul className="mt-4 space-y-2.5">
              {EXTERNAL.map((slug) => (
                <li key={slug} className="text-[15px] text-[#d2e4f0]">
                  {bySlug[slug]?.name ?? slug}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="label-eyebrow">Capacities</p>
            <ul className="mt-4 space-y-2.5">
              {INTERNAL.map((slug) => (
                <li key={slug} className="text-[15px] text-[#d2e4f0]">
                  {bySlug[slug]?.name ?? slug}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-sm italic leading-relaxed text-[#9fb9cc]">
          Six you need. Seven you can do.
        </p>

        <p className="rounded-2xl border border-[#7ec8e3]/25 bg-[#7ec8e3]/[0.06] px-5 py-4 text-[15px] leading-7 text-[#d2e4f0]">
          This is what matters in general. For what matters for you,{" "}
          <Link
            to="/problems"
            className="text-[#7ec8e3] underline decoration-[#7ec8e3]/40 underline-offset-2 transition hover:text-white"
          >
            start where you actually are
          </Link>
          .
        </p>
      </section>

      <section className="space-y-8">
        <SectionTitle>Where the evidence is strongest</SectionTitle>
        <div className="space-y-7">
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">
                Sleep — the best evidence of the thirteen.
              </strong>
            </p>
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              Both directions are well established: what losing it does to you, and what fixing it
              does for you.
            </p>
            <Apparatus>
              Deprivation: 154 experiments over fifty years.
              <Fn n={9} /> Improvement: 65 trials, 8,608 people.
              <Fn n={4} />
            </Apparatus>
          </div>
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">
                Connection — strong evidence that it matters, and the fix is narrower than people
                assume.
              </strong>
            </p>
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              Being poorly connected predicts dying earlier about as reliably as smoking does. And
              it can be changed — but what works is group settings rather than one-to-one, in person
              rather than through a screen, and psychological work on how a person reads social
              situations rather than simply more contact.
            </p>
            <Apparatus>
              148 studies, 308,849 people.
              <Fn n={3} /> Across 280 studies, group-based work reduced loneliness about twice as
              much as individual work, and in-person about twice as much as digital.
              <Fn n={5} />
            </Apparatus>
          </div>
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">
                Environment — the most rigorous single study in the whole evidence base.
              </strong>
            </p>
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              Office workers were tested on different days in air of different quality. Neither they
              nor the researchers knew which air they were breathing. Scores were 61% higher in
              low-chemical air, and 101% higher with good ventilation.
            </p>
            <Apparatus>
              One controlled exposure study, 24 participants.
              <Fn n={6} />
            </Apparatus>
          </div>
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">
                Sustenance — the widest gap of anything here, and some of the weakest results when
                tested.
              </strong>
            </p>
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              The richest one per cent of American men live 14.6 years longer than the poorest one
              per cent. But giving people money improves their mental health far less than a gap that
              size would lead you to expect.
            </p>
            <Apparatus>
              Income and life expectancy: US tax and mortality records, 1.4 billion person-years.
              <Fn n={7} /> Cash transfers: 38 studies, 111,066 people, a small improvement — less
              than psychotherapy achieves.
              <Fn n={8} />
            </Apparatus>
          </div>
        </div>
      </section>
    </div>
  );
}

function EvidenceTab({
  empty,
  total,
}: {
  empty: number;
  total: number;
}) {
  const levers = getLeversInOrder();

  return (
    <div className="space-y-14">
      <section className="space-y-5">
        <SectionTitle>What wellbeing means here</SectionTitle>
        <Prose>
          <p>Wellbeing is measured in two places: the body and the mind.</p>
          <p>
            The body means the organism functioning — alive, rested, fed, watered, moving, out of
            pain. The mind means mental, emotional and intellectual life in order — calm, clear,
            composed, content, undisturbed, kind.
          </p>
          <p>
            Those are the two ways a person suffers. Either the body is not well, or the mind is not
            well. Everything in this framework works on one or the other, and most things touch
            both.
          </p>
          <p>
            There is a third thing and it has no measure. Awareness itself — the fact of being
            conscious, before anything you are conscious of — cannot be measured from outside,
            because an experiment measures something observed and the observer never appears among
            the observed. This framework holds that resting there changes everything downstream. It
            does not claim research has shown that, and the evidence base says so on its own page.
          </p>
        </Prose>
      </section>

      <section className="space-y-6">
        <SectionTitle>What this evidence can establish</SectionTitle>
        <Prose>
          <p>
            Two research passes covered all thirteen levers against eleven different measures of
            wellbeing — from risk of death to how much your mind races. One pattern came out clearer
            than anything else.
          </p>
          <p>
            <strong className="font-semibold text-white">
              What is well evidenced is restoring something missing. What is barely evidenced
              anywhere is improving someone who is already working.
            </strong>
          </p>
        </Prose>

        <div className="space-y-6">
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">
                Water is the clearest case of the whole pattern.
              </strong>{" "}
              Being two per cent dehydrated measurably blunts your attention.
              <Fn n={10} /> Drinking more water when you are already hydrated does nothing, and most
              advice to do so is unsupported. Same substance, opposite directions.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">
                Losing sleep takes away your capacity to feel good.
              </strong>{" "}
              Fifty years of experiments — 154 studies — found that every way of shortening or
              interrupting sleep reduced good feeling, and that of everything measured, this was the
              most consistent effect of all. It is not simply that you feel worse. You become less
              able to feel well.
              <Fn n={9} />
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">
                Bad air makes you think worse — and this is the one finding here that nobody can
                argue with.
              </strong>{" "}
              Office workers were tested in air of different quality without knowing which air they
              were in. Neither did the researchers. Scores were 61% higher in low-chemical air and
              101% higher with good ventilation.
              <Fn n={6} />
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">Losing your job shortens your life.</strong>{" "}
              Across 42 studies, unemployment carried a 63% higher risk of death.
              <Fn n={11} />
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
              <strong className="font-semibold text-white">
                Being poor shortens it a great deal more.
              </strong>{" "}
              Between the richest and poorest one per cent of American men, the gap in life
              expectancy is 14.6 years.
              <Fn n={7} />
            </p>
          </div>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            None of those rests on anyone&apos;s opinion of how they feel. Several were measured
            without the participants knowing what was being tested.
          </p>
        </div>

        <aside className="rounded-2xl border border-[#7ec8e3]/30 bg-[#7ec8e3]/[0.07] px-5 py-6 sm:px-7">
          <p className="display text-xl text-white sm:text-2xl">How to read a result like this</p>
          <div className="mt-4 space-y-4 text-[15px] leading-7 text-[#d2e4f0] sm:text-base sm:leading-8">
            <p>
              Most research on wellbeing compares people who did the thing against people who did
              nothing at all. That is a weak test. Being in a study does some of the work by itself —
              somebody is paying you attention, you expect to improve, and you know which group you
              are in.
            </p>
            <p>
              The stronger test gives the comparison group something else plausible to do. If the
              thing being tested is better than <em className="italic">that</em>, the effect is
              probably real.
            </p>
            <p>
              <strong className="font-semibold text-white">
                Almost everything in this field looks good against the weak test. Much less survives
                the strong one.
              </strong>{" "}
              That distinction does more work on this page than any single number.
            </p>
          </div>
        </aside>

        <div className="space-y-5">
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            <strong className="font-semibold text-white">
              Against the strong test, most of this field stops working.
            </strong>
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            Mindfulness courses turn out to be no better than the other things people were given
            instead. The review covering this ran to 136 trials and 11,605 people, though only a
            handful of those used a genuine comparison activity — which is itself part of the
            problem.
            <Fn n={12} />
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            Meditation only improved compassion in studies using the weak comparison. And only when
            the meditation teacher was one of the authors of the paper.
            <Fn n={13} />
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            Slow, paced breathing performed no better than a placebo breathing pattern that
            participants found just as convincing, in a trial of 400 people.
            <Fn n={14} /> Both groups improved. They just did not differ from each other — which is
            what these results usually mean.
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            Exercise&apos;s effect on wellbeing is small.
            <Fn n={15} />
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            The MIND diet was given to 604 people for three years against a carefully matched
            control diet. It did nothing measurable for their thinking.
            <Fn n={16} />
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            And giving people money improves their mental health considerably less than
            psychotherapy does, across 38 studies and 111,066 people.
            <Fn n={8} />
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            This is not a fact about meditation and it is not a fact about money. It is a fact about
            the field.
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            So the claim this framework makes is narrow, and it is the useful one.{" "}
            <strong className="font-semibold text-white">
              Find what is missing and restore it.
            </strong>{" "}
            Not: take a life that already works and optimise it into bliss.
          </p>
          <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
            Across two full passes, thirteen levers and eleven measures, we found very little
            evidence that anything here improves a person who is already functioning well. What this
            framework actually claims — find your weakest point, work there, keep at it over time —
            has never been tested at all. The evidence page says so, and so do we.
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <SectionTitle>Why the numbers understate the conditions</SectionTitle>
        <Prose>
          <p>
            Here is a figure that looks like it contradicts everything above.{" "}
            <strong className="font-semibold text-white">
              Income accounts for under two per cent of the difference in life satisfaction between
              people
            </strong>
            , across Britain, Australia, the United States and Indonesia.
            <Fn n={17} />
          </p>
          <p>That sounds like money barely matters. It means close to the opposite.</p>
          <p>
            Nearly everyone in those studies already has food and a roof. When almost everybody has
            enough of something, that thing cannot explain why some of them are happier than others —
            there is nothing left for it to explain. The figure measures how much money separates
            people who all have enough. It does not measure how much money matters.
          </p>
          <p>Run the same calculation on oxygen and it would come out at zero.</p>
        </Prose>
      </section>

      <section className="space-y-5">
        <SectionTitle>What has barely been studied at all</SectionTitle>
        <Prose>
          <p>One more thing, and it is why this page gives you no league table.</p>
          <p>
            Four of the things people most want from this are almost entirely unstudied. Whether
            anything produces a quiet mind. Whether anything makes you better at holding yourself
            together. Whether anything produces the kind of contentment that does not depend on
            getting more. Whether anything makes a person kinder.
          </p>
          <p>
            We looked for all four across all thirteen levers.{" "}
            <strong className="font-semibold text-white">
              Of {total} possible findings, {empty} do not exist.
            </strong>{" "}
            Contentment has been studied for none of the thirteen. Composure for one.
          </p>
          <p className="italic text-[#d2e4f0]">
            (That count is ours, from our own searches. No published paper reports it, and you are
            welcome to check it.)
          </p>
          <p>
            These are not minor outcomes. For most people they are the whole point. The research has
            not reached them — which means anybody ranking wellbeing practices against them is
            guessing, including this page, which is why it does not.
          </p>
        </Prose>

        <div className="mt-8 hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr>
                <th className="pb-3 pr-3 text-xs font-normal uppercase tracking-[0.16em] text-[#9fb9cc]">
                  Lever
                </th>
                {OUTCOMES.map((outcome) => (
                  <th
                    key={outcome.id}
                    className="px-1 pb-3 text-center text-[10px] font-normal uppercase tracking-[0.12em] text-[#9fb9cc]"
                  >
                    {outcome.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {levers.map((lever) => (
                <tr key={lever.slug}>
                  <td className="py-1.5 pr-3 text-sm text-[#d2e4f0]">{lever.name}</td>
                  {OUTCOMES.map((outcome) => {
                    const present = FINDING_GRID[lever.slug as LeverSlug][outcome.id];
                    return (
                      <td key={outcome.id} className="px-1 py-1.5 text-center">
                        <span
                          aria-label={present ? "Finding exists" : "No finding"}
                          className={
                            present
                              ? "inline-block h-4 w-4 rounded-sm bg-[#7ec8e3]/45"
                              : "inline-block h-4 w-4 rounded-sm border border-white/20 bg-transparent"
                          }
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-[#9fb9cc]">
            {empty} of {total}. Contentment has been studied for none of the thirteen. Our own
            count, from our own searches.
          </p>
        </div>

        <div className="mt-6 space-y-3 sm:hidden">
          {OUTCOMES.map((outcome) => {
            const studied = levers.filter(
              (lever) => FINDING_GRID[lever.slug as LeverSlug][outcome.id],
            ).length;
            return (
              <p key={outcome.id} className="text-[15px] text-[#d2e4f0]">
                {outcome.label} — studied for {studied} of 13.
              </p>
            );
          })}
          <p className="pt-2 text-sm text-[#9fb9cc]">
            {empty} of {total}. Contentment has been studied for none of the thirteen. Our own
            count, from our own searches.
          </p>
        </div>
      </section>
    </div>
  );
}

function SequenceTab() {
  return (
    <div className="space-y-14">
      <section className="space-y-5">
        <SectionTitle>The governing rule</SectionTitle>
        <Prose>
          <p>
            <strong className="font-semibold text-white">The Rule.</strong>{" "}
            <em className="italic">
              Find the single biggest obstacle to your well-being right now. Address that and
              nothing else. Once it moves, reassess.
            </em>
          </p>
          <p>
            The instinct when you are suffering is to take on everything at once. The result is
            overwhelm, inconsistency, and the false conclusion that the tools don&apos;t work. The
            tools work. Overloading yourself fails.
          </p>
          <p>
            Every human system has a single point of greatest friction at any given time. This
            bottleneck determines the quality of everything downstream. Address anything other than
            the bottleneck and it remains — silently defeating every other intervention. Address it
            directly and the entire system shifts.
          </p>
          <p>
            This is the practical form of all of it. The research cannot usefully tell you which
            lever matters most to people in general. It can tell you that whatever is missing from a
            life dominates that life.
          </p>
        </Prose>
      </section>

      <section className="space-y-5">
        <SectionTitle>Practise more often rather than for longer</SectionTitle>
        <Prose>
          <p>
            The clearest thing known about how much of something to do is that frequency matters
            more than total amount. In psychological treatment, the total number of sessions and the
            total hours spent predict almost nothing once everything else is accounted for. What
            predicted a better outcome was doing it twice a week instead of once, with the same
            number of sessions in total.
            <Fn n={19} />
          </p>
          <p>
            One randomised trial tested exactly that. Everyone got the same treatment and the same
            maximum number of sessions; only the frequency changed. The twice-weekly group improved
            more, and half as many of them dropped out.
            <Fn n={20} />
          </p>
        </Prose>
        <Apparatus>
          70 studies and 5,403 people for the pattern;
          <Fn n={19} /> one randomised trial of 200 for the direct test.
          <Fn n={20} /> A later re-analysis weakened the first finding, and the trial&apos;s
          advantage had faded by two years, so treat this as the better bet rather than a settled
          fact.
        </Apparatus>
        <Prose>
          <p>
            The practical version:{" "}
            <strong className="font-semibold text-white">
              ten minutes most days beats an hour on Sunday.
            </strong>{" "}
            And if you can only do one thing, do it more often rather than for longer.
          </p>
        </Prose>
      </section>

      <section className="space-y-5">
        <SectionTitle>Look for movement early. Don&apos;t give up early.</SectionTitle>
        <Prose>
          <p>
            The instinct when a practice isn&apos;t working is to do more of it. The research on how
            much treatment people actually need points somewhere more useful than that: improvement
            is front-loaded. Most of the change that is going to happen happens in the early part,
            and the returns on continuing flatten out after that. The people who respond fastest
            show the first signs within about the first four sessions, and by around the eighth most
            of the improvement that is coming has arrived.
            <Fn n={21} />
          </p>
          <p>
            But &quot;front-loaded&quot; is not the same as &quot;quick.&quot; The point at which
            someone is more likely than not to be a non-responder sits much later — around
            twenty-six sessions, not four. Nothing moving in the first month means you are not one
            of the fast responders. It does not yet mean this is the wrong lever.
          </p>
          <p>
            So: practise it consistently and look honestly for movement in the first few weeks. If
            something has shifted, keep going — you are on the curve. If nothing has, give it a
            proper run rather than switching immediately. Change the lever when you have given it a
            real stretch and it has still done nothing, not at the first month of silence.
          </p>
        </Prose>
        <Apparatus>
          This cuts against how most of this is taught, in both directions. It is also the one piece
          of structure that nearly everything with good evidence behind it has, and that most
          self-help does not.
          <Fn n={21} />
        </Apparatus>
        <Prose>
          <p>
            One caveat the research is clear about: these are figures from clinical treatment,
            mostly in counselling centres and mostly for common problems. Nobody has tested what the
            right stopping point is for a self-administered practice.
          </p>
        </Prose>
      </section>

      <section className="space-y-8">
        <div>
          <SectionTitle>Three phases</SectionTitle>
          <p className="mt-3 text-sm leading-relaxed text-[#9fb9cc]">
            Conditions first, then a sensible default entry, then root-cause work — in that order.
          </p>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/12 bg-gradient-to-br from-[#7ec8e3]/[0.08] via-transparent to-[#0a1628]/40 px-5 py-7 sm:px-8">
            <p className="label-eyebrow">Phase 01</p>
            <h3 className="display mt-2 text-2xl text-white">The external audit</h3>
            <Prose>
              <p className="mt-4">
                Before intensifying any inner practice, check the conditions: sleep, food, money,
                connection, environment, contact with the natural world. Meditating while sleeping
                four hours a night is like taking medicine while still drinking the poison.
              </p>
            </Prose>
          </div>

          <div className="rounded-2xl border border-white/12 bg-gradient-to-br from-[#7ec8e3]/[0.08] via-transparent to-[#0a1628]/40 px-5 py-7 sm:px-8">
            <p className="label-eyebrow">Phase 02</p>
            <h3 className="display mt-2 text-2xl text-white">A sensible default entry</h3>
            <Prose>
              <p className="mt-4">
                <strong className="font-semibold text-white">
                  Breath is the usual way in, and not because it does the most.
                </strong>{" "}
                Once the conditions are stable enough to practise, breath is the fastest-acting and
                lowest-barrier thing here. It needs no experience, no belief and no particular state
                of readiness; it changes your heart rate within minutes, and your blood pressure
                over a few weeks of daily practice;
                <Fn n={18} /> and it is safe for almost everyone. That makes it a sensible default,
                not a rule. If what is missing points somewhere else, go there.
              </p>
            </Prose>
          </div>

          <div className="rounded-2xl border border-white/12 bg-gradient-to-br from-[#7ec8e3]/[0.08] via-transparent to-[#0a1628]/40 px-5 py-7 sm:px-8">
            <p className="label-eyebrow">Phase 03</p>
            <h3 className="display mt-2 text-2xl text-white">Root-cause work</h3>
            <Prose>
              <p className="mt-4">
                Once the system can hold it, deepen into awareness and heart work. Stability before
                depth. Do not push into the deepest practices while capacity is still depleted —
                rest and pacing matter more than intensity.
              </p>
            </Prose>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <SectionTitle>Five patterns this most often takes</SectionTitle>
          <p className="mt-3 text-sm leading-relaxed text-[#9fb9cc]">
            Not a second diagnosis page — priority logic. Each pattern points to the problem pages
            that do the actual work.
          </p>
        </div>
        <div className="space-y-4">
          {FAILURE_PATTERNS.map((pattern) => (
            <article
              key={pattern.id}
              className="rounded-2xl border border-[#7ec8e3]/22 bg-[#7ec8e3]/[0.05] px-5 py-6 sm:px-6"
            >
              <p className="label-eyebrow">Pattern {pattern.id}</p>
              <h3 className="display mt-2 text-2xl text-white">{pattern.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-[#d2e4f0]">{pattern.lead}</p>
              <ul className="mt-4 space-y-2 text-sm text-[#b8d4e8]/90">
                {pattern.signs.map((sign) => (
                  <li key={sign} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7ec8e3]/70" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-[#9fb9cc]">
                First lever:{" "}
                <Link
                  to="/practices/$leverSlug"
                  params={{ leverSlug: pattern.firstLever.slug }}
                  className="text-[#7ec8e3] underline decoration-[#7ec8e3]/35 underline-offset-2"
                >
                  {pattern.firstLever.name}
                </Link>
              </p>
              <p className="mt-2 text-sm text-[#b8d4e8]">
                Diagnose on{" "}
                {pattern.problemLinks.map((problem, index) => (
                  <span key={problem.slug}>
                    {index > 0 ? " · " : null}
                    <Link
                      to="/problems/$slug"
                      params={{ slug: problem.slug }}
                      className="text-[#7ec8e3] underline decoration-[#7ec8e3]/35 underline-offset-2"
                    >
                      {problem.title}
                    </Link>
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function LeverMapTab({
  levers,
}: {
  levers: Array<{ slug: string; name: string; number: number; summaryLine?: string }>;
}) {
  return (
    <div className="space-y-8">
      <div>
        <SectionTitle>The lever map</SectionTitle>
        <p className="mt-3 text-sm leading-relaxed text-[#9fb9cc]">
          What each lever does, and the evidence page for what research shows. This is the index for
          the thirteen lever evidence pages.
        </p>
      </div>
      <div className="space-y-3">
        {levers.map((lever) => (
          <div
            key={lever.slug}
            className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-4 sm:px-5"
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display tracking-[0.18em] text-[#7ec8e3]/80">
                {String(lever.number).padStart(2, "0")}
              </span>
              <Link
                to="/practices/$leverSlug"
                params={{ leverSlug: lever.slug }}
                className="display text-xl text-white transition hover:text-[#7ec8e3]"
              >
                {lever.name}
              </Link>
            </div>
            {lever.summaryLine ? (
              <p className="mt-2 text-sm leading-6 text-[#b8d4e8]/90">{lever.summaryLine}</p>
            ) : null}
            <p className="mt-3">
              <Link
                to="/evidence/levers/$leverSlug"
                params={{ leverSlug: lever.slug }}
                className="text-xs tracking-wide text-[#9fb9cc] transition hover:text-[#7ec8e3]"
              >
                Evidence · What the research shows for {lever.name} →
              </Link>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SafetyTab() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#dcb48d]/35 bg-[#dcb48d]/[0.07] px-5 py-7 sm:px-8">
        <p className="label-eyebrow text-[#f0dcc8]">Read before intensifying</p>
        <h2 className="display mt-2 text-2xl text-[#f0dcc8] sm:text-3xl">
          Pacing, safety, and the kundalini dimension
        </h2>
        <Prose>
          <p className="mt-5 text-[#e8dcc8]">
            Go slowly. Do not stack intense breathwork, long sits and sleep restriction in the same
            week. If you are exhausted, sick, or unstable, prioritise rest over more practice.
            Overexertion is not depth.
          </p>
          <p className="text-[#e8dcc8]">
            Breathwork that raises activation, and the deepest awareness practices, are not for
            every state. If you have a history of mania, psychosis, trauma that floods when you sit
            still, or uncontrolled medical conditions, get clinical guidance before intensifying.
          </p>
        </Prose>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-6 sm:px-7">
        <p className="text-sm leading-relaxed text-[#9fb9cc]">
          What follows is a traditional account and a description of experience. No research
          establishes it. It is here because people who encounter these states need something to
          orient by.
        </p>
        <h3 className="display text-xl text-white sm:text-2xl">Kundalini — orientation only</h3>
        <Prose>
          <p>
            Some traditions describe a rising of latent energy along the spine when practice
            deepens. People sometimes report heat, spontaneous movement, intense emotion, or
            sleeplessness. Treat those reports as experiences to pace around, not as goals to chase.
            If something like that arrives, reduce intensity, sleep, eat, and get grounded company —
            do not push through.
          </p>
        </Prose>
      </section>
    </div>
  );
}
