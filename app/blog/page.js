import Image from "next/image";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import PostMeta from "@/components/PostMeta";
import { posts, BLOG_ENABLED } from "@/data/posts";

export const metadata = {
  title: "Writings",
  description: "Road trips, hikes and life in the US, written by Van Den Pham.",
};

function ComingSoon() {
  return (
    <div className="card soon">
      <svg className="soon-art" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M8 6 V25 H14" fill="none" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 25 L19 15 L25 25" fill="none" stroke="#f0883e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h2>Coming soon</h2>
      <p className="c">
        Stories from the road are on their way: California&apos;s coast, Colorado&apos;s alpine lakes and my first climb up
        Brown&apos;s Peak.
      </p>
      <p className="soon-cmd">
        <span className="hl">$</span> git commit -m &quot;first post&quot;
        <span className="cursor" />
      </p>
      <Link className="back" href="/">
        <IconArrowLeft size={18} /> Back to Portfolio
      </Link>
    </div>
  );
}

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className="blogpage">
      <Link className="back" href="/">
        <IconArrowLeft size={18} /> Back to Portfolio
      </Link>
      <h1 className="btitle">Writings</h1>
      {BLOG_ENABLED ? (
        <div className="bgrid">
          {sorted.map((p) => (
            <Link className="bcard" href={`/blog/${p.slug}`} key={p.slug}>
              <div className="cover">
                <Image src={p.cover} alt="" fill sizes="(min-width: 900px) 600px, 100vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="bmeta">
                <h3>{p.title}</h3>
                <PostMeta post={p} />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <ComingSoon />
      )}
    </section>
  );
}
