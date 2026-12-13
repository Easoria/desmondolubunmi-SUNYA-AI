import type { ServiceItem, ServiceKind } from "@/lib/types";

const ONE_OFF = /\b(pilot|one-off|one off|awareness month|webinar|world mental health day|guest speaker|pop-up|pop up|4-week|four-week|short workshop|campaign weekend|taster)\b/i;
const ONGOING = /\b(weekly|ongoing|every week|each week|counselling|counseling|support group|1-to-1|one-to-one|one to one|helpline|drop-in|drop in|per year|core service|regular)\b/i;

export function classifyService(name: string, detail = ""): ServiceKind {
  const text = `${name} ${detail}`;
  const oneOff = ONE_OFF.test(text);
  const ongoing = ONGOING.test(text);
  if (oneOff && !ongoing) return "one_off";
  if (ongoing && !oneOff) return "ongoing";
  if (oneOff && ongoing) return "unsorted";
  return "unsorted";
}

export function servicesFromLines(lines: string[]): ServiceItem[] {
  const seen = new Set<string>();
  const items: ServiceItem[] = [];
  for (const line of lines) {
    const name = line.replace(/\s+/g, " ").trim();
    if (name.length < 8 || name.length > 180) continue;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      id: stableId(key),
      name,
      detail: "",
      kind: classifyService(name),
    });
  }
  return items.slice(0, 24);
}

function stableId(value: string): string {
  let hash = 0;
  for (const char of value) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return `svc_${hash.toString(16)}`;
}
