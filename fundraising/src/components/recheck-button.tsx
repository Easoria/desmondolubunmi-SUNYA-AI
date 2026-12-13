"use client";

import { useState } from "react";
import { recheckSource } from "@/app/actions";

export function RecheckButton({ url }: { url: string }) {
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run() {
    setBusy(true);
    try {
      const result = await recheckSource(url);
      if (result.status !== "ok") {
        setNote(`Check returned ${result.httpStatus ?? result.status}. Link stays off donor pages.`);
        return;
      }
      const found = result.fundraisingEmails.length
        ? `Email read on the page: ${result.fundraisingEmails.join(", ")}`
        : "No fundraising email on the page.";
      const ignored = result.ignoredJournalistEmails.length
        ? ` Ignored a journalists-only inbox (${result.ignoredJournalistEmails.join(", ")}).`
        : "";
      setNote(found + ignored);
    } catch (error) {
      setNote(error instanceof Error ? error.message : "Check failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button className="btn-ghost" type="button" onClick={run} disabled={busy} style={{ marginTop: 8 }}>
        {busy ? "Checking…" : "Re-check this page"}
      </button>
      {note ? <div style={{ marginTop: 6, fontSize: 13 }}>{note}</div> : null}
    </div>
  );
}
