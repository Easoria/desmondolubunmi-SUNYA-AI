"use client";

import { useEffect, useRef, useState } from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { editSelection, saveCanvas } from "@/app/actions";
import { htmlToText, wordCount } from "@/lib/canon/linter";
import type { MicroAction } from "@/lib/canon/micro-edit";
import type { LintReport, ProposalPack } from "@/lib/types";

export function CanvasDesk({
  proposal,
  funderName,
  initialReport,
  sample,
}: {
  proposal: ProposalPack;
  funderName: string;
  initialReport: LintReport;
  sample: boolean;
}) {
  const [tab, setTab] = useState<"email" | "proposal" | "internal">("email");
  const [report, setReport] = useState(initialReport);
  const [tier, setTier] = useState<1 | 2 | 3>(proposal.selectedTier);
  const [seasonal, setSeasonal] = useState(proposal.seasonal);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const active = useRef<Editor | null>(null);

  const email = useEditor({
    extensions: [StarterKit],
    content: proposal.emailHtml,
    immediatelyRender: false,
    editorProps: { attributes: { class: "copy" } },
  });
  const proposalEditor = useEditor({
    extensions: [StarterKit],
    content: proposal.proposalHtml,
    immediatelyRender: false,
    editorProps: { attributes: { class: "copy" } },
  });
  const internal = useEditor({
    extensions: [StarterKit],
    content: textToHtml(proposal.internalHtml),
    immediatelyRender: false,
  });

  useEffect(() => {
    active.current = email;
  }, [email]);

  const emailWords = email ? wordCount(email.getText()) : wordCount(htmlToText(proposal.emailHtml));

  async function persist() {
    if (!email || !proposalEditor || !internal) return;
    setBusy(true);
    try {
      const next = await saveCanvas({
        proposalId: proposal.id,
        emailHtml: email.getHTML(),
        proposalHtml: proposalEditor.getHTML(),
        internalHtml: internal.getText(),
        seasonal,
        selectedTier: tier,
      });
      setReport(next);
      setMessage(next.passed ? "Saved. The linter is clear." : "Saved. The linter still has items to fix before you print.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function micro(action: MicroAction) {
    const editor = active.current;
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const selection = editor.state.doc.textBetween(from, to, " ");
    if (!selection.trim()) {
      setMessage("Highlight a paragraph in the open document first. The rest of the pack stays as it is.");
      return;
    }
    setBusy(true);
    try {
      const replacement = await editSelection(proposal.id, action, selection);
      editor.chain().focus().setTextSelection({ from, to }).insertContent(replacement).run();
      setMessage("That selection was rewritten. The other paragraphs were left alone.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Edit failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      {sample ? <div className="banner">Sample pack. Do not send it.</div> : null}
      <div className="nav no-print">
        <button className={tab === "email" ? "btn" : "btn-ghost"} type="button" onClick={() => setTab("email")}>
          Cover email ({emailWords} words)
        </button>
        <button className={tab === "proposal" ? "btn" : "btn-ghost"} type="button" onClick={() => setTab("proposal")}>
          Proposal
        </button>
        <button className={tab === "internal" ? "btn" : "btn-ghost"} type="button" onClick={() => setTab("internal")}>
          Internal brief
        </button>
        <label style={{ gridTemplateColumns: "auto 1fr", alignItems: "center" }}>
          Tier to steward
          <select value={tier} onChange={(event) => setTier(Number(event.target.value) as 1 | 2 | 3)}>
            <option value={1}>Tier 1 community grant</option>
            <option value={2}>Tier 2 supporting partner</option>
            <option value={3}>Tier 3 lead partner</option>
          </select>
        </label>
        <label style={{ gridTemplateColumns: "auto 1fr", alignItems: "center" }}>
          <input type="checkbox" checked={seasonal} onChange={(event) => setSeasonal(event.target.checked)} />
          Seasonal mode
        </label>
      </div>
      <div className="nav no-print">
        <button className="btn-ghost" type="button" disabled={busy} onClick={() => micro("simpler")}>
          Make simpler
        </button>
        <button className="btn-ghost" type="button" disabled={busy} onClick={() => micro("jargon")}>
          Check jargon
        </button>
        <button className="btn-ghost" type="button" disabled={busy} onClick={() => micro("tier")}>
          Adjust tier math
        </button>
        <button className="btn-ghost" type="button" disabled={busy} onClick={() => micro("swap")}>
          Swap case study
        </button>
        <button className="btn" type="button" disabled={busy} onClick={persist}>
          Save
        </button>
        <a className="btn-ghost" href={`/charities/${proposal.charityId}/print/${proposal.funderId}`}>
          Print / PDF
        </a>
      </div>
      {message ? <p className="banner no-print">{message}</p> : null}
      <div className={tab === "email" ? "editor" : "editor"} style={{ display: tab === "email" ? "block" : "none" }} onMouseDown={() => (active.current = email)}>
        <EditorContent editor={email} />
      </div>
      <div style={{ display: tab === "proposal" ? "block" : "none" }} className="editor" onMouseDown={() => (active.current = proposalEditor)}>
        <EditorContent editor={proposalEditor} />
      </div>
      <div style={{ display: tab === "internal" ? "block" : "none" }} className="editor" onMouseDown={() => (active.current = internal)}>
        <EditorContent editor={internal} />
      </div>
      <section className="card no-print">
        <p className="kicker">Quality linter</p>
        {report.passed ? <p>No errors on the last save. Word count is checked when you save.</p> : null}
        <div className="issues">
          {report.issues.map((issue, index) => (
            <div key={`${issue.originalText}-${index}`} className={issue.severity === "warning" ? "issue warn" : "issue"}>
              <strong>{issue.location}</strong>: {issue.originalText}. {issue.suggestedFix}
            </div>
          ))}
          {report.issues.length === 0 ? <p>Clear.</p> : null}
        </div>
        <p style={{ color: "var(--muted)" }}>Donor: {funderName}. Highlight a passage before a micro-edit. Saving strips any link that is not HTTP 200.</p>
      </section>
    </div>
  );
}

function textToHtml(text: string): string {
  if (text.includes("<p")) return text;
  return text
    .split(/\n\n+/)
    .map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br>")}</p>`)
    .join("");
}
