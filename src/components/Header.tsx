import Link from "next/link";
import { site } from "@/lib/site";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/family/zeak", label: "Family" }
];

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Home">
        <span className="brand-mark">CM</span>
        <span>{site.name}</span>
      </Link>
      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
