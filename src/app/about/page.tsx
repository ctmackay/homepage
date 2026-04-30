import Link from "next/link";
import { site } from "@/lib/site";

export default function AboutPage() {
  return (
    <section className="page-shell">
      <p className="eyebrow">About</p>
      <h1>Building useful software without making the hosting bill the main character.</h1>
      <p className="lead">
        This site collects personal writing, shipped projects, experiments, and a private family area. Replace this
        copy with your real bio, current work, and the kinds of projects you want people to associate with you.
      </p>
      <div className="link-panel">
        {site.socials.map((social) => (
          <Link href={social.href} key={social.label}>
            {social.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
