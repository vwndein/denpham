import { profile } from "@/data/site";

async function getContributions() {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`, {
      next: { revalidate: 60 * 60 * 12 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;
const TOP = 16;

export default async function GithubActivity() {
  const data = await getContributions();
  const days = data?.contributions ?? [];
  const total = data?.total?.lastYear;

  const lead = days.length ? new Date(days[0].date + "T12:00:00").getDay() : 0;
  const cells = days.length ? days.map((d, i) => ({ ...d, idx: i + lead })) : Array.from({ length: 371 }, (_, i) => ({ idx: i, level: 0 }));
  const weeks = Math.ceil((cells.length + lead) / 7);

  const months = [];
  cells.forEach((d) => {
    if (!d.date) return;
    const dt = new Date(d.date + "T12:00:00");
    if (dt.getDate() <= 7 && dt.getDay() === 0) months.push({ x: Math.floor(d.idx / 7) * STEP, label: dt.toLocaleString("en-US", { month: "short" }) });
  });

  const width = weeks * STEP - GAP;
  const height = TOP + 7 * STEP - GAP;

  return (
    <div className="card pad ghcard">
      <svg className="ghsvg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="GitHub contributions in the last year">
        {months.map((m, i) => (
          <text key={i} x={m.x} y={10} className="ghm">
            {m.label}
          </text>
        ))}
        {cells.map((d) => (
          <rect
            key={d.idx}
            x={Math.floor(d.idx / 7) * STEP}
            y={TOP + (d.idx % 7) * STEP}
            width={CELL}
            height={CELL}
            rx={2}
            style={{ fill: `var(--g${d.level ?? 0})` }}
          >
            {d.date && <title>{`${d.count} contributions on ${d.date}`}</title>}
          </rect>
        ))}
      </svg>
      <div className="legend">
        <span>{total != null ? `${total} contributions in the last year` : "Activity is loading from GitHub"}</span>
        <span>
          Less <i style={{ background: "var(--g0)" }} />
          <i style={{ background: "var(--g1)" }} />
          <i style={{ background: "var(--g2)" }} />
          <i style={{ background: "var(--g3)" }} />
          <i style={{ background: "var(--g4)" }} /> More
        </span>
      </div>
    </div>
  );
}
