import Link from "next/link";

export function Shell({
  children,
  crumbs,
}: {
  children: React.ReactNode;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <div className="shell">
      <header className="top no-print">
        <Link href="/" className="brand">
          <small>Irish charity fundraising</small>
          <strong>Meitheal</strong>
        </Link>
        <nav className="nav">
          {crumbs?.map((crumb) => (
            <Link key={crumb.href} href={crumb.href} className="btn-ghost">
              {crumb.label}
            </Link>
          ))}
        </nav>
      </header>
      {children}
    </div>
  );
}
