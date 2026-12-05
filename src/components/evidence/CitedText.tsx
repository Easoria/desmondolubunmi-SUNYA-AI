import type { ReactNode } from "react";

/**
 * Renders prose that may contain footnote markers like [^12].
 * Markers become superscript links to #fn-{n} (or a custom prefix).
 */
export function CitedText({
  text,
  idPrefix = "fn",
}: {
  text: string;
  idPrefix?: string;
}) {
  const parts = text.split(/(\[\^\d+\])/g);
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[\^(\d+)\]$/);
        if (!match) return <span key={index}>{part}</span>;
        const n = match[1];
        return (
          <sup key={index}>
            <a
              href={`#${idPrefix}-${n}`}
              className="text-[#7ec8e3] no-underline hover:text-white"
              aria-label={`Reference ${n}`}
            >
              {n}
            </a>
          </sup>
        );
      })}
    </>
  );
}

/** Bold segments marked with **...** — matches mechanism-page grade lines. */
export function BoldMarkedText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

/** Bold + footnote markers in one pass — for Spec 52 v4 claim lines. */
export function MarkedCitedText({
  text,
  idPrefix = "fn",
}: {
  text: string;
  idPrefix?: string;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\^\d+\])/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const match = part.match(/^\[\^(\d+)\]$/);
        if (match) {
          const n = match[1];
          return (
            <sup key={index}>
              <a
                href={`#${idPrefix}-${n}`}
                className="text-[#7ec8e3] no-underline hover:text-white"
                aria-label={`Reference ${n}`}
              >
                {n}
              </a>
            </sup>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

/** Spec 52 v4 claim + optional italic apparatus line. */
export function FindingBlock({
  claim,
  apparatus,
  idPrefix = "fn",
}: {
  claim: string;
  apparatus?: string;
  idPrefix?: string;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[15px] leading-7 text-[#b8d4e8] sm:text-base sm:leading-8">
        <MarkedCitedText text={claim} idPrefix={idPrefix} />
      </p>
      {apparatus ? (
        <p className="text-[0.85rem] italic leading-6 text-[#9fb9cc]">
          <MarkedCitedText text={apparatus} idPrefix={idPrefix} />
        </p>
      ) : null}
    </div>
  );
}

export function ReferenceList({
  references,
  idPrefix = "fn",
  heading = "References",
}: {
  references: string[];
  idPrefix?: string;
  heading?: string;
}) {
  if (!references.length) return null;
  return (
    <section
      className="mt-16 border-t border-white/10 pt-8"
      aria-labelledby={`${idPrefix}-refs-heading`}
    >
      <h2 id={`${idPrefix}-refs-heading`} className="display text-2xl text-white sm:text-3xl">
        {heading}
      </h2>
      <p className="mt-3 text-sm italic text-[#9fb9cc]">APA 7th.</p>
      <ol className="mt-6 list-decimal space-y-4 pl-5 text-sm leading-6 text-[#9bb4c8]">
        {references.map((entry, index) => (
          <li key={index} id={`${idPrefix}-${index + 1}`} className="scroll-mt-28 pl-1">
            <ReferenceEntry text={entry} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function ReferenceEntry({ text }: { text: string }) {
  // Split out italic journal/book markers *...* and bare DOI/URL links.
  const nodes: ReactNode[] = [];
  const tokenRe = /(\*[^*]+\*|https?:\/\/[^\s]+)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(<span key={key++}>{text.slice(last, match.index)}</span>);
    }
    const token = match[0];
    if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(<em key={key++}>{token.slice(1, -1)}</em>);
    } else {
      nodes.push(
        <a
          key={key++}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#7ec8e3] underline decoration-[#7ec8e3]/35 underline-offset-2 hover:text-white"
        >
          {token}
        </a>,
      );
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(<span key={key++}>{text.slice(last)}</span>);
  return <>{nodes}</>;
}
