import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { IconArrowLeft } from "@tabler/icons-react";
import PostMeta from "@/components/PostMeta";
import { posts, getPost, BLOG_ENABLED } from "@/data/posts";

export function generateStaticParams() {
  return BLOG_ENABLED ? posts.map((p) => ({ slug: p.slug })) : [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, openGraph: { title: post.title, images: [post.cover] } };
}

export default async function PostPage({ params }) {
  if (!BLOG_ENABLED) redirect("/blog");
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <section className="blogpage">
      <article className="post">
        <Link className="back" href="/blog">
          <IconArrowLeft size={18} /> Back to Writings
        </Link>
        <h1 className="post-title">{post.title}</h1>
        <PostMeta post={post} />
        <div className="cover">
          <Image src={post.cover} alt="" fill priority sizes="760px" style={{ objectFit: "cover" }} />
        </div>
        {post.body.map(([kind, text], i) =>
          kind === "h" ? <h2 key={i}>{text}</h2> : kind === "q" ? <blockquote key={i}>{text}</blockquote> : <p key={i}>{text}</p>
        )}
        <Link className="back" href="/blog" style={{ marginTop: 20 }}>
          <IconArrowLeft size={18} /> More writings
        </Link>
      </article>
    </section>
  );
}
