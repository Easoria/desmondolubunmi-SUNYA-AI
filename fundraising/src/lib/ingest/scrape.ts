import * as cheerio from "cheerio";
import { parseBrand } from "@/lib/ingest/brand";
import { servicesFromLines } from "@/lib/ingest/classify";
import type { BrandKit, ServiceItem } from "@/lib/types";

export type ScrapeResult = {
  title: string | null;
  description: string | null;
  brandKit: BrandKit;
  services: ServiceItem[];
  textExcerpt: string;
  notes: string[];
  usedJina: boolean;
};

const FETCH_HEADERS = {
  "User-Agent": "MeithealCharityIngest/1.0 (Irish charity fundraising workspace; +https://www.meitheal.local)",
  Accept: "text/html,application/xhtml+xml",
};

export async function scrapeCharitySite(url: string, fetchImpl: typeof fetch = fetch): Promise<ScrapeResult> {
  const pageUrl = normaliseWebsite(url);
  const notes: string[] = [];
  let html = await fetchText(pageUrl, fetchImpl);
  let usedJina = false;
  const firstPass = parseHtml(html, pageUrl);
  if (firstPass.textExcerpt.length < 400) {
    notes.push("The first fetch was thin, so a Jina reader fallback was used.");
    const jina = await fetchText(`https://r.jina.ai/${pageUrl}`, fetchImpl);
    if (jina.trim().length > firstPass.textExcerpt.length) {
      html = markdownToHtml(jina);
      usedJina = true;
    }
  }
  const parsed = parseHtml(html, pageUrl);
  return { ...parsed, notes: [...notes, ...parsed.notes], usedJina };
}

export function parseHtml(html: string, pageUrl: string): ScrapeResult {
  const $ = cheerio.load(html);
  $("script, style, noscript, svg").remove();
  const title = $("title").first().text().trim() || null;
  const description = $('meta[name="description"]').attr("content")?.trim() || null;
  const lines: string[] = [];
  $("h1, h2, h3, li, p").each((_, element) => {
    const text = $(element).text().replace(/\s+/g, " ").trim();
    if (text) lines.push(text);
  });
  const services = servicesFromLines(lines.filter(looksLikeService));
  const textExcerpt = lines.join("\n").slice(0, 4000);
  const notes: string[] = [];
  if (services.length === 0) {
    notes.push("No service lines were obvious. Add ongoing work and one-off pilots by hand.");
  } else if (services.some((service) => service.kind === "unsorted")) {
    notes.push("Some lines were not clearly ongoing or one-off. Sort them before you verify.");
  }
  return {
    title,
    description,
    brandKit: parseBrand(html, pageUrl),
    services,
    textExcerpt,
    notes,
    usedJina: false,
  };
}

function looksLikeService(line: string): boolean {
  if (line.length < 12 || line.length > 160) return false;
  if (/cookie|privacy|subscribe|all rights reserved|skip to/i.test(line)) return false;
  return /service|support|counsell|group|therapy|programme|program|workshop|helpline|session|pilot|webinar|anxiety|depression|wellbeing/i.test(line);
}

async function fetchText(url: string, fetchImpl: typeof fetch): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const response = await fetchImpl(url, { headers: FETCH_HEADERS, signal: controller.signal, redirect: "follow" });
    if (!response.ok) {
      throw new Error(`Fetch failed (${response.status}) for ${url}`);
    }
    const text = await response.text();
    return text.slice(0, 1_500_000);
  } finally {
    clearTimeout(timer);
  }
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.split("\n").map((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("# ")) return `<h1>${escapeHtml(trimmed.slice(2))}</h1>`;
    if (trimmed.startsWith("## ")) return `<h2>${escapeHtml(trimmed.slice(3))}</h2>`;
    if (trimmed.startsWith("- ")) return `<li>${escapeHtml(trimmed.slice(2))}</li>`;
    if (!trimmed) return "";
    return `<p>${escapeHtml(trimmed)}</p>`;
  });
  return lines.join("\n");
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function normaliseWebsite(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) throw new Error("Add a website URL first.");
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const parsed = new URL(withProtocol);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Use an http or https website.");
  }
  return parsed.toString();
}
