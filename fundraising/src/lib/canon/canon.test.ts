import { describe, expect, it } from "vitest";
import { verifyBlockers } from "@/lib/canon/gate";
import { htmlToText, lintDonorPack, wordCount } from "@/lib/canon/linter";
import { observeEmails } from "@/lib/canon/observe-email";
import { stripUnverifiedLinks, type UrlCheck } from "@/lib/canon/url-check";
import { costPerPerson, peopleForAmount, unitEstimateSentence } from "@/lib/canon/unit-math";
import { exampleCharity } from "@/lib/example-charity";
import { loadContacts, loadFunders, loadOccupiedDoors } from "@/lib/funders/load";
import { matchFunders } from "@/lib/funders/match";
import { parseBrand } from "@/lib/ingest/brand";
import { classifyService } from "@/lib/ingest/classify";
import { extractAuditedFigures } from "@/lib/ingest/figures";
import { parseHtml } from "@/lib/ingest/scrape";
import { addMonths, obligationsForFunded } from "@/lib/pipeline/obligations";
import { rewriteSelection } from "@/lib/canon/micro-edit";
import { composePack } from "@/lib/proposals/compose";
import { blankCharity } from "@/lib/blank-charity";
import type { ProposalPack } from "@/lib/types";

const now = "2026-12-13T12:00:00.000Z";

describe("unit math", () => {
  it("divides audited fields and refuses to guess", () => {
    expect(costPerPerson(500_000, 5_000)).toBe(100);
    expect(costPerPerson(500_000, 0)).toBeNull();
    expect(peopleForAmount(10_000, 100)).toBe(100);
    const sentence = unitEstimateSentence({
      annualExpenditure: 500_000,
      directUsersCount: 5_000,
      yearLabel: "2025",
    });
    expect(sentence).toContain("Based on 2025 audited figures");
    expect(sentence).toContain("roughly 100 adults");
    expect(sentence?.toLowerCase()).not.toContain("guarantee");
    expect(sentence?.toLowerCase()).toContain("not a promise");
  });
});

describe("service separation", () => {
  it("keeps a past webinar out of ongoing services", () => {
    expect(classifyService("Weekly anxiety and depression support groups")).toBe("ongoing");
    expect(classifyService("Four-week guest webinar for Mental Health Awareness Month 2024")).toBe("one_off");
    expect(classifyService("A community project in the town")).toBe("unsorted");
  });
});

describe("audited figures", () => {
  it("reads labelled numbers and leaves the rest null", () => {
    const figures = extractAuditedFigures(
      "In 2025 charitable expenditure was €500,000. Direct users supported 5,000. Statutory income €350,000. Total income €500,000.",
    );
    expect(figures.annualExpenditure).toBe(500_000);
    expect(figures.directUsersCount).toBe(5_000);
    expect(figures.statutoryIncome).toBe(350_000);
    expect(figures.clinicalInteractionsCount).toBeNull();
  });
});

describe("brand kit", () => {
  it("reads theme colour and logo from the page", () => {
    const html = `<html><head>
      <meta name="theme-color" content="#14532d">
      <meta property="og:image" content="/logo.png">
      <style>a { color: #14532d; } .b { color: #b45309; }</style>
    </head></html>`;
    const brand = parseBrand(html, "https://harbour.example/");
    expect(brand.primaryHex).toBe("#14532d");
    expect(brand.logoUrl).toBe("https://harbour.example/logo.png");
    expect(brand.secondaryHex).toBe("#b45309");
  });
});

describe("website parse", () => {
  it("sorts ongoing groups away from a one-off webinar", () => {
    const html = `<h2>Weekly anxiety support groups for adults</h2><p>Low-cost one-to-one counselling for adults across the year.</p><li>Four-week guest webinar during a pilot awareness month</li>`;
    const parsed = parseHtml(html, "https://harbour.example/");
    const ongoing = parsed.services.filter((service) => service.kind === "ongoing").map((service) => service.name);
    const oneOff = parsed.services.filter((service) => service.kind === "one_off").map((service) => service.name);
    expect(ongoing.some((name) => /weekly/i.test(name))).toBe(true);
    expect(oneOff.some((name) => /webinar/i.test(name))).toBe(true);
  });
});

describe("funder radar", () => {
  const charity = exampleCharity("c1", now);
  const rows = matchFunders({
    charity,
    funders: loadFunders(),
    contacts: loadContacts(),
    overrides: [],
  });

  it("drops polls, occupied doors, and excluded industries", () => {
    const byId = new Map(rows.map((row) => [row.funder.id, row]));
    expect(byId.get("lidl-ireland")?.included).toBe(false);
    expect(byId.get("applegreen")?.included).toBe(false);
    expect(byId.get("electric-ireland")?.included).toBe(false);
    expect(byId.get("diageo")?.included).toBe(false);
    expect(byId.get("flutter")?.included).toBe(false);
    expect(byId.get("tesco-ireland")?.included).toBe(false);
    expect(byId.get("laya-healthcare")?.included).toBe(true);
    expect(byId.get("pfizer-ireland")?.included).toBe(true);
    expect(byId.get("medtronic")?.included).toBe(true);
    expect(byId.get("clare-communities-fund")?.included).toBe(false);
  });

  it("stores no guessed fundraising email", () => {
    const contacts = loadContacts();
    for (const contact of contacts) {
      if (contact.email) expect(contact.confidence).toBe("VERIFIED_EMAIL");
    }
    expect(contacts.some((contact) => contact.email)).toBe(false);
    const blob = JSON.stringify(loadFunders()) + JSON.stringify(contacts);
    expect(blob).not.toContain("mediaqueriesireland@pfizer.com");
    expect(blob).not.toContain("firstname.lastname");
    for (const door of loadOccupiedDoors()) {
      expect(["Pieta", "Jigsaw", "Family Carers Ireland"]).toContain(door.lockedWith);
    }
  });
});

describe("donor pack", () => {
  const charity = exampleCharity("c1", now);
  const funder = loadFunders().find((item) => item.id === "laya-healthcare");
  if (!funder) throw new Error("missing laya");
  const draft = composePack({
    charity,
    funder,
    contacts: loadContacts().filter((contact) => contact.funderId === funder.id),
    seasonal: false,
    excludedNames: ["Lidl Ireland"],
  });

  it("passes the canon linter for the example charity", () => {
    const report = lintDonorPack({
      emailText: draft.emailText,
      proposalText: draft.proposalText,
      charity,
      seasonal: false,
    });
    expect(report.issues, JSON.stringify(report.issues, null, 2)).toEqual([]);
    expect(wordCount(draft.emailText)).toBeGreaterThanOrEqual(180);
    expect(wordCount(draft.emailText)).toBeLessThanOrEqual(240);
  });

  it("puts direct impact first and keeps tier 1 free of staff talks", () => {
    const proposal = draft.proposalText.toLowerCase();
    const impact = proposal.indexOf("direct social impact");
    const report = proposal.indexOf("impact and esg");
    expect(impact).toBeGreaterThan(-1);
    expect(impact).toBeLessThan(report);
    expect(proposal).not.toContain("four-week guest webinar");
    expect(proposal).not.toContain("sponsored by");
    expect(proposal).toContain("supported by laya healthcare");
    expect(draft.proposalText).toContain("One annual Impact and ESG summary");
    expect(draft.proposalText).not.toMatch(/\)\. one /);
    expect(draft.emailText.toLowerCase()).not.toContain("eap");
    expect(draft.internalHtml).toContain("not for the donor");
    expect(draft.proposalText).not.toContain("not for the donor");
  });
});

describe("gate and obligations", () => {
  it("blocks a blank profile and accepts the example", () => {
    expect(verifyBlockers(blankCharity("b", now)).length).toBeGreaterThan(0);
    expect(verifyBlockers(exampleCharity("c", now))).toEqual([]);
  });

  it("creates three stewardship dates when a deal is funded", () => {
    const proposal = {
      id: "p1",
      selectedTier: 1,
    } as ProposalPack;
    const rows = obligationsForFunded(proposal, "2026-01-15T00:00:00.000Z");
    expect(rows.map((row) => row.dueOn)).toEqual(["2026-04-15", "2026-07-15", "2026-12-15"]);
    expect(rows.some((row) => /workshop/i.test(row.title))).toBe(false);
    expect(addMonths("2026-01-31T00:00:00.000Z", 1)).toBe("2026-02-28");
  });
});

describe("micro edit", () => {
  it("splits a long clause and leaves the rest of the document alone", () => {
    const charity = exampleCharity("c", now);
    const source = "Any grant would fund net-new reach, a distinct cohort, or core capacity where the funder allows it.";
    const next = rewriteSelection("simpler", source, charity);
    expect(next).not.toBe(source);
    expect(next).toContain("Any grant would fund net-new reach.");
    expect(next).toContain("It would also fund a distinct cohort.");
    expect(next).toContain("It would also fund core capacity where the funder allows it.");
    expect(next).not.toMatch(/^A distinct cohort/);
    expect(() => rewriteSelection("simpler", "Short line.", charity)).toThrow(/already short/);
  });
});

describe("contacts and links", () => {
  it("ignores a journalists-only inbox", () => {
    const text = "Media queries: please email mediaqueriesireland@pfizer.com. This address is for journalists.";
    const observed = observeEmails(text);
    expect(observed[0]?.journalistsOnly).toBe(true);
  });

  it("strips a link that did not return 200", () => {
    const html = `<p>See <a href="https://example.com/missing">the page</a>.</p>`;
    const checks: UrlCheck[] = [{ url: "https://example.com/missing", status: "not_found", httpStatus: 404, finalUrl: null }];
    expect(stripUnverifiedLinks(html, checks)).toBe("<p>See the page.</p>");
  });
});

describe("linter catches banned copy", () => {
  it("flags jargon, a one-off service, and a bracket", () => {
    const charity = exampleCharity("c", now);
    const report = lintDonorPack({
      emailText: "x ".repeat(190),
      proposalText: `What Laya receives: a digital self-care toolkit. ${charity.services[2]?.name}. [Insert name]. Sponsored by Laya. Direct social impact comes after the toolkit. Community Grant includes a live online insight session. Supporting Partner later.`,
      charity,
      seasonal: false,
    });
    expect(report.passed).toBe(false);
    const text = report.issues.map((issue) => issue.originalText.toLowerCase()).join(" | ");
    expect(text).toContain("toolkit");
    expect(text).toContain("four-week");
    expect(text).toContain("[insert name]");
  });
});

void htmlToText;
