import type { Metadata } from "next";
import BondStory from "./BondStory";
import ChemistryBackdrop from "@/components/ChemistryBackdrop";
import styles from "./why.module.css";

export const metadata: Metadata = { title: "Why Us" };

const reasons = [
  {
    title: "Unmatched quality",
    body: "Stringent safety, quality standards, and reliable, high-performance products.",
    icon: (
      <>
        <path d="M32 5 55 14V29Q55 48 32 59Q9 48 9 29V14Z"/>
        <path data-accent="" d="m20 31 8 8 17-18"/>
        <circle cx="45" cy="21" r="3"/>
      </>
    ),
  },
  {
    title: "Innovative solutions",
    body: "Modern technology, a research-driven approach and continuous product improvement.",
    icon: (
      <>
        <path d="M22 7H42M26 7V25L10 51Q7 57 15 57H49Q57 57 54 51L38 25V7"/>
        <path data-accent="" d="M19 38Q26 34 32 38T45 38"/>
        <circle cx="26" cy="47" r="2.5"/>
        <circle cx="35" cy="31" r="2.5"/>
        <circle cx="37" cy="46" r="2"/>
      </>
    ),
  },
  {
    title: "Expert team",
    body: "Skilled chemical engineers and chemists working together.",
    icon: (
      <>
        <path data-accent="" d="M29 27 21 16M37 28 47 22M26 38 16 45M38 39 44 48"/>
        <circle cx="32" cy="33" r="8"/>
        <circle cx="17" cy="11" r="6"/>
        <circle cx="53" cy="19" r="6"/>
        <circle cx="11" cy="49" r="6"/>
        <circle cx="48" cy="53" r="6"/>
      </>
    ),
  },
  {
    title: "Customer-centric approach",
    body: "Responsive service, friendly interaction, tailored solutions and consistent performance.",
    icon: (
      <>
        <path d="M54 36Q59 31 59 24C59 12 45 6 32 6S5 12 5 25Q5 37 18 42L16 53 30 45"/>
        <path data-accent="" d="M32 42a14 14 0 1 0 28 0 14 14 0 1 0-28 0M40 42l4 4 8-9"/>
        <circle cx="18" cy="25" r="1.5"/>
        <circle cx="28" cy="25" r="1.5"/>
        <circle cx="38" cy="25" r="1.5"/>
      </>
    ),
  },
];

type Point = [number, number];
const centers: Point[] = [[86, 257], [202, 161], [329, 234], [438, 134]];
const satellites: Point[] = [[53, 158], [180, 53], [354, 342], [478, 221]];

function Bond({ from, to, radius = 8 }: { from: Point; to: Point; radius?: number }) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  return (
    <g transform={`translate(${from.join(" ")}) rotate(${angle})`}>
      <rect data-rod="" y={-radius} width={Math.hypot(dx, dy)} height={2 * radius} fill="url(#tube)" />
    </g>
  );
}

function Atom({ center, r, amber }: { center: Point; r: number; amber?: boolean }) {
  return (
    <g transform={`translate(${center.join(" ")})`}>
      <g data-atom="">
        <circle r={r} fill={amber ? "url(#amber)" : "url(#glass)"} />
        <ellipse cx={-r * .31} cy={-r * .55} rx={r * .34} ry={r * .17}
          transform="rotate(-23)" fill="white" opacity=".66" />
        <circle r={r * .93} stroke="white" strokeOpacity=".32" fill="none" />
      </g>
    </g>
  );
}

function Molecule() {
  return (
    <svg className={styles.model} viewBox="0 0 525 395" aria-hidden="true">
      <defs>
<radialGradient id="amber" cx=".38" cy=".25" r=".79">
        <stop stopColor="#ffedd4"/>
        <stop offset=".35" stopColor="#ff914c"/>
        <stop offset=".7" stopColor="#e65416"/>
        <stop offset=".89" stopColor="#aa3809"/>
        <stop offset="1" stopColor="#ffb177"/>
        </radialGradient>
<radialGradient id="glass" cx=".38" cy=".25" r=".8">
        <stop stopColor="white"/>
        <stop offset=".55" stopColor="#f5f5f5"/>
        <stop offset=".87" stopColor="#aaa99f"/>
        <stop offset="1" stopColor="#fff"/>
        </radialGradient>
<linearGradient id="tube" x2="0" y2="1">
        <stop stopColor="#aaa99f"/>
        <stop offset=".33" stopColor="#fff"/>
        <stop offset=".87" stopColor="#95958e"/>
        <stop offset="1" stopColor="#d8d6c9"/>
        </linearGradient>
        </defs>
<g fill="none" stroke="#52555a" opacity=".24" strokeDasharray="2 6">
        <circle cx="262" cy="198" r="189"/>
        <circle cx="262" cy="198" r="142"/>
        <path d="M86 257L202 161 329 234 438 134"/></g>
      {centers.map((center, i) => (
        <g key={i} data-part={i}>
          {i > 0 && <Bond from={centers[i - 1]} to={center} />}
          <Bond from={center} to={satellites[i]} radius={5} />
          <Atom center={satellites[i]} r={21} />
        </g>
      ))}
      {centers.map((center, i) => (
        <g key={i} data-part={i}>
          <Atom center={center} r={[43, 54, 49, 41][i]} amber={i % 2 === 0} />
        </g>
      ))}
    </svg>
  );
}

export default function WhyUsPage() {
  return (
    <BondStory>
      <div className={`${styles.stage} relative isolate`}>
        <ChemistryBackdrop />
        <h1>Why Us</h1>
        <div className={styles.scene}>
          <Molecule />
          <div className={styles.items}>
            {reasons.map(({ title, body, icon }, i) => (
              <article key={title}>
                <div className={styles.step} aria-hidden="true">
                  <svg viewBox="0 0 64 64">{icon}</svg>
                  <span>0{i + 1} / 04</span>
                </div>
                <h2>{title}</h2>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.track} aria-hidden="true">
          {reasons.map(({ title }) => <i key={title}><b /></i>)}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2V21M5 14L12 21L19 14" />
          </svg>
        </div>
      </div>
    </BondStory>
  );
}
