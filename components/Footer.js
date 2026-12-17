import { IconMail } from "@tabler/icons-react";
import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href={`mailto:${profile.email}`}>
        <IconMail size={18} />
        Contact: {profile.email}
      </a>
    </footer>
  );
}
