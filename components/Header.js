import Link from "next/link";
import { IconBrandGithub, IconBrandLinkedin, IconNotebook, IconFileCv } from "@tabler/icons-react";
import ThemeToggle from "./ThemeToggle";
import TypedName from "./TypedName";
import { profile } from "@/data/site";

export default function Header() {
  return (
    <header className="card site-header">
      <Link href="/" className="logo">
        <span className="tag">&lt;/&gt;</span>
        <TypedName text={profile.name} />
      </Link>
      <nav className="nav">
        <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
          <IconBrandGithub size={22} />
        </a>
        <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
          <IconBrandLinkedin size={22} />
        </a>
        <span className="sep" />
        <Link href="/blog" aria-label="Writings">
          <IconNotebook size={22} />
        </Link>
        <a href={profile.resume} aria-label="Resume" target="_blank" rel="noreferrer">
          <IconFileCv size={22} />
        </a>
        <span className="sep" />
        <ThemeToggle />
      </nav>
    </header>
  );
}
