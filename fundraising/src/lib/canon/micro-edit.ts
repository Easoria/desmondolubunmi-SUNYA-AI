import { applyPlainFixes } from "@/lib/canon/linter";
import { unitEstimateSentence } from "@/lib/canon/unit-math";
import type { Charity } from "@/lib/types";

export type MicroAction = "simpler" | "jargon" | "tier" | "swap";

export function rewriteSelection(action: MicroAction, selection: string, charity: Charity): string {
  const text = selection.trim();
  if (!text) throw new Error("Highlight a paragraph first.");
  if (action === "simpler") return simpler(text);
  if (action === "jargon") return applyPlainFixes(text);
  if (action === "tier") return tierMath(text, charity);
  return swapStory(text, charity);
}

function simpler(text: string): string {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const next = sentences.map(simplifySentence).join(" ");
  if (next.trim() === text.trim()) {
    throw new Error("That sentence is already short. Nothing was changed.");
  }
  return next;
}

function simplifySentence(sentence: string): string {
  const listed = splitListedObjects(sentence);
  if (listed) return listed;
  const words = sentence.split(/\s+/);
  const pivot = words.findIndex((word, index) => index > 6 && index < words.length - 6 && /^(and|but)$/i.test(word));
  if (words.length >= 24 && pivot > 0) {
    const head = words.slice(0, pivot).join(" ").replace(/[,:;]$/, "");
    const tail = words.slice(pivot + 1).join(" ");
    return `${head}. ${tail.charAt(0).toUpperCase()}${tail.slice(1)}`;
  }
  return sentence;
}

/** "would fund A, B, or C" becomes three short sentences that keep the verb. */
function splitListedObjects(sentence: string): string | null {
  const match = sentence.match(/^(.*?\b(would|could|can|will))\s+([a-z]+)\s+(.+?)\.?$/i);
  if (!match) return null;
  const [, prefix, modal, verb, rest] = match;
  if (!/, (?:or|and) /i.test(rest)) return null;
  const parts = rest.split(/,\s+(?:or|and)\s+|,\s+/i).map((part) => part.trim()).filter(Boolean);
  if (parts.length < 2 || parts.length > 4) return null;
  return parts
    .map((part, index) =>
      index === 0
        ? `${prefix} ${verb} ${part}.`
        : `It ${modal.toLowerCase()} also ${verb} ${part}.`,
    )
    .join(" ");
}

function tierMath(text: string, charity: Charity): string {
  const estimate = unitEstimateSentence(charity);
  if (!estimate) return text;
  if (/€|euro|adults|impact/i.test(text)) {
    return text.replace(/based on[^.]+\./i, estimate).includes(estimate) && /based on/i.test(text)
      ? text.replace(/based on[^.]+\./i, estimate)
      : `${text.replace(/\s+$/, "")} ${estimate}`;
  }
  return `${text} ${estimate}`;
}

function swapStory(text: string, charity: Charity): string {
  if (charity.proof.length < 2) {
    throw new Error("Add a second story on the truth profile before swapping.");
  }
  const current = charity.proof.findIndex(
    (item) => text.includes(item.quote) || text.includes(item.title) || text.includes(item.story.slice(0, 40)),
  );
  const next = charity.proof[(current + 1) % charity.proof.length];
  return `${next.title}. ${next.story} “${next.quote}” — ${next.quoteAttribution}`;
}
