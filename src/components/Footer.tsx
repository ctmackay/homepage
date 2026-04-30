import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>Built for writing, shipping, and sharing the parts that should stay private.</p>
      <div className="footer-links">
        {site.socials.map((social) => (
          <Link href={social.href} key={social.label}>
            {social.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
