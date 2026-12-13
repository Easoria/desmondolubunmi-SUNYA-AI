"use client";

export function PrintButton({ disabled }: { disabled: boolean }) {
  return (
    <button className="btn" type="button" disabled={disabled} onClick={() => window.print()}>
      Print or save as PDF
    </button>
  );
}
