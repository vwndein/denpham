import Image from "next/image";
import Link from "next/link";
import { IconBriefcase } from "@tabler/icons-react";
import HomeGrid from "@/components/HomeGrid";
import GithubActivity from "@/components/GithubActivity";
import TravelCard from "@/components/TravelCard";
import { profile, experience, skills } from "@/data/site";

export default function Home() {
  const left = (
    <section className="card pad lcard">
      <div className="photo">
        <Image
          src={profile.photoWide}
          alt="Van Den Pham sitting on a rock above a turquoise alpine lake"
          fill
          priority
          sizes="(min-width: 900px) 400px, 100vw"
          style={{ objectFit: "cover", objectPosition: "62% 40%" }}
        />
      </div>
      <h1 className="name">{profile.name}</h1>
      <p className="roles">aka {profile.nickname} · {profile.roles.join(" · ")}</p>
      <div className="intro">
        <p>Welcome. I hope you enjoy your visit, and that something here sparks your curiosity.</p>
        <p>
          Lately, I have a passion for <span className="hl">real-time systems</span> and{" "}
          <span className="hl">AI-powered tools</span>: building products like a live transit map and a degree planner
          that solve problems people actually run into.
        </p>
        <p>
          I love traveling, from desert peaks in Arizona to alpine lakes in Colorado. View my travel blog{" "}
          <Link className="hl" href="/blog" style={{ textDecoration: "underline" }}>
            here
          </Link>
          .
        </p>
      </div>
    </section>
  );

  const middle = (
    <>
      <section className="card">
        <div className="ehead">
          <h2 className="sec">Experience</h2>
          <p className="sub">
            <IconBriefcase size={15} aria-hidden="true" /> {experience.length} positions · 1 internship
          </p>
        </div>
        <ul className="exp">
          {experience.map((e) => (
            <li key={e.org}>
              <span className="logo-x">
                <Image src={e.logo} alt={`${e.org} logo`} fill sizes="44px" style={{ objectFit: "contain" }} />
              </span>
              <div>
                <span className="org">{e.org}</span>
                <p className="role">{e.role}</p>
                <p className="when">{e.when}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="card pad skcard">
        <h2 className="sec">Skills</h2>
        <div className="skills">
          {skills.map((g) => (
            <div className="sk" key={g.group}>
              <p className="f">{g.group[0].toUpperCase() + g.group.slice(1)}</p>
              <div>
                {g.items.map(([icon, label]) => (
                  <span key={label}>
                    <i className={`devicon-${icon}`} aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );

  return (
    <>
      <div className="home">
        <HomeGrid left={left} middle={middle} />
        <section className="bottom">
          <GithubActivity />
          <TravelCard />
        </section>
      </div>
    </>
  );
}
