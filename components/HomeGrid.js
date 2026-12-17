"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  IconArrowDown,
  IconArrowRight,
  IconX,
  IconWorld,
  IconExternalLink,
  IconBrandGithub,
  IconChevronDown,
} from "@tabler/icons-react";
import { projects } from "@/data/site";

const featured = projects.filter((p) => p.featured);

function ProjectLinks({ p, className }) {
  if (!p.live && !p.repo) return null;
  return (
    <div className={className}>
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer">
          <IconExternalLink size={16} /> Visit
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer">
          <IconBrandGithub size={16} /> Code
        </a>
      )}
    </div>
  );
}

function Shot({ p, className, sizes }) {
  const img = p.image ? (
    <Image src={p.image} alt={`${p.title} screenshot`} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: "top" }} />
  ) : (
    <span>{p.title}</span>
  );
  const cls = `${className}${p.image ? "" : " ph"}`;
  const style = p.image ? undefined : { background: "rgba(0,0,0,.15)" };
  if (!p.live) return <div className={cls} style={style}>{img}</div>;
  return (
    <a className={`${cls} shot-link`} href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
      {img}
    </a>
  );
}

export default function HomeGrid({ left, middle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState({});
  const listRef = useRef(null);
  const panelRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const root = listRef.current;
    if (!root || open) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { root, threshold: 0.55 }
    );
    cardRefs.current.forEach((c) => c && io.observe(c));
    return () => io.disconnect();
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openFull = () => {
    setOpen(true);
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  return (
    <main className={`grid3${open ? " open" : ""}`}>
      {left}
      <div className="col midcol">{middle}</div>

      <section className="card pcol" id="projects" ref={panelRef}>
        <div className="pview">
          <div className="ptop">
            <button type="button" onClick={() => listRef.current?.scrollTo({ top: 0, behavior: "smooth" })}>
              Featured projects <IconArrowDown size={16} />
            </button>
            <button type="button" onClick={openFull}>
              Explore all <IconArrowRight size={16} />
            </button>
          </div>
          <div className="plist" ref={listRef} style={{ backgroundColor: featured[active].color }}>
            {featured.map((p, i) => (
              <article
                key={p.title}
                className={`proj${i === active ? " on" : ""}`}
                data-i={i}
                ref={(el) => (cardRefs.current[i] = el)}
              >
                <Shot p={p} className="shot" sizes="420px" />
                <div className="ptitle">
                  <h3>{p.title}</h3>
                  {p.live && <span className="live">Live</span>}
                </div>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <ProjectLinks p={p} className="links" />
              </article>
            ))}
          </div>
          <div className="pdots">
            {featured.map((p, i) => (
              <i key={p.title} className={i === active ? "on" : ""} />
            ))}
          </div>
        </div>

        <div className="pfull">
          <div className="fhead">
            <div>
              <h2 className="sec" style={{ fontSize: 24 }}>Projects</h2>
              <p className="sub">
                <IconWorld size={15} aria-hidden="true" /> {projects.length} projects · Updated December 2026
              </p>
            </div>
            <button type="button" className="pclose" onClick={() => setOpen(false)} aria-label="Close projects">
              <IconX size={22} />
            </button>
          </div>
          <div className="fgrid">
            {projects.map((p, i) => (
              <article key={p.title} className={`fcard${expanded[i] ? " more" : ""}`}>
                {p.image ? (
                  <Shot p={p} className="fimg" sizes="300px" />
                ) : (
                  <div className="fimg fph" style={{ background: p.color }}>
                    <span>{p.title}</span>
                  </div>
                )}
                <h3>
                  {p.title}
                  {p.live && <span className="live">Live</span>}
                </h3>
                <p className="fdesc">{p.description}</p>
                <button type="button" className="rm" onClick={() => setExpanded((x) => ({ ...x, [i]: !x[i] }))}>
                  {expanded[i] ? "Show less" : "Read more"} <IconChevronDown size={15} />
                </button>
                <div className="ftags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <ProjectLinks p={p} className="flinks" />
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
