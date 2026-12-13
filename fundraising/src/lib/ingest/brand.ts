import type { BrandKit } from "@/lib/types";

const HEX = /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;

export function parseBrand(html: string, pageUrl: string): BrandKit {
  const theme = metaContent(html, "theme-color") ?? metaContent(html, "msapplication-TileColor");
  const colors = rankedColors(html);
  const primary = normaliseHex(theme) ?? colors[0] ?? "#1e4a38";
  const secondary = colors.find((color) => color !== primary) ?? shiftHex(primary);
  return {
    logoUrl: resolveUrl(pageUrl, findLogo(html)),
    primaryHex: primary,
    secondaryHex: secondary,
    fontStack: findFont(html),
  };
}

export function findLogo(html: string): string | null {
  const og = metaProperty(html, "og:image");
  if (og) return og;
  const apple = linkHref(html, "apple-touch-icon");
  if (apple) return apple;
  const icon = linkHref(html, "icon") ?? linkHref(html, "shortcut icon");
  return icon;
}

function rankedColors(html: string): string[] {
  const counts = new Map<string, number>();
  for (const match of html.matchAll(HEX)) {
    const hex = normaliseHex(match[0]);
    if (!hex || isNeutral(hex)) continue;
    counts.set(hex, (counts.get(hex) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([hex]) => hex);
}

export function normaliseHex(value: string | null | undefined): string | null {
  if (!value) return null;
  const raw = value.trim();
  const match = raw.match(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (!match) return null;
  let hex = match[1];
  if (hex.length === 3) hex = hex.split("").map((char) => char + char).join("");
  return `#${hex.toLowerCase()}`;
}

function isNeutral(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max - min < 18) return true;
  if (max < 28 || min > 235) return true;
  return false;
}

function shiftHex(hex: string): string {
  const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + 36);
  const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + 24);
  const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + 12);
  return `#${[r, g, b].map((part) => part.toString(16).padStart(2, "0")).join("")}`;
}

function metaContent(html: string, name: string): string | null {
  const pattern = new RegExp(`<meta[^>]*(?:name|property)=(["'])${name}\\1[^>]*content=(["'])(.*?)\\2`, "i");
  const reverse = new RegExp(`<meta[^>]*content=(["'])(.*?)\\1[^>]*(?:name|property)=(["'])${name}\\3`, "i");
  return html.match(pattern)?.[3] ?? html.match(reverse)?.[2] ?? null;
}

function metaProperty(html: string, property: string): string | null {
  return metaContent(html, property);
}

function linkHref(html: string, rel: string): string | null {
  const pattern = new RegExp(`<link[^>]*rel=(["'])(?:[^"']*\\b)?${rel}\\b[^"']*\\1[^>]*href=(["'])(.*?)\\2`, "i");
  const reverse = new RegExp(`<link[^>]*href=(["'])(.*?)\\1[^>]*rel=(["'])(?:[^"']*\\b)?${rel}\\b[^"']*\\3`, "i");
  return html.match(pattern)?.[3] ?? html.match(reverse)?.[2] ?? null;
}

function findFont(html: string): string | null {
  const match = html.match(/font-family\s*:\s*([^;}{]+)/i);
  if (!match) return null;
  const stack = match[1].trim().replace(/["']/g, "");
  if (!stack || /inherit|initial/i.test(stack)) return null;
  return stack.slice(0, 120);
}

export function resolveUrl(pageUrl: string, href: string | null): string | null {
  if (!href) return null;
  try {
    return new URL(href, pageUrl).toString();
  } catch {
    return null;
  }
}
