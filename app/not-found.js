import Link from "next/link";

export default function NotFound() {
  return (
    <section className="blogpage">
      <h1 className="btitle">404</h1>
      <p className="c">This page doesn&apos;t exist.</p>
      <Link className="back" href="/">Back to Portfolio</Link>
    </section>
  );
}
