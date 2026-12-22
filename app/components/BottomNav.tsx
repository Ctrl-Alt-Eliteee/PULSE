const items = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Explore", href: "/?view=explore", icon: "explore" },
  { label: "Saved", href: "/saved", icon: "saved" },
  { label: "Profile", href: "/?view=profile", icon: "profile" },
];

function NavIcon({ name }: { name: string }) {
  const props = { width: 21, height: 21, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "home") return <svg {...props}><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2v-9Z" /></svg>;
  if (name === "explore") return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z"/></svg>;
  if (name === "saved") return <svg {...props}><path d="M6.5 4.8A1.8 1.8 0 0 1 8.3 3h7.4a1.8 1.8 0 0 1 1.8 1.8V21l-5.5-3.6L6.5 21V4.8Z" /></svg>;
  return <svg {...props}><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>;
}

export default function BottomNav({ active, savedCount = 0 }: { active: string; savedCount?: number }) {
  return <nav className="bottom-nav" aria-label="Main navigation">
    {items.map((item) => <a key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} href={item.href} aria-current={active === item.label ? "page" : undefined}>
      <NavIcon name={item.icon}/><span>{item.label}</span>{item.label === "Saved" && savedCount > 0 && <i className="saved-count">{savedCount}</i>}
    </a>)}
  </nav>;
}
