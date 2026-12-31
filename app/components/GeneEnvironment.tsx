"use client";
import { useEffect, useState } from "react";

const environments = [
  { name: "A good mentor", talent: "Confidence to ask research questions", lit: [1, 2, 3], color: "#ffc857" },
  { name: "Curiosity", talent: "A talent for discovery", lit: [5, 6, 7], color: "#5ee6c5" },
  { name: "Opportunity", talent: "Skill in building things that help people", lit: [9, 10, 11], color: "#ff8fa3" },
];

// Add your other websites here later: give each one a link.
const directions = [
  { icon: "🌙", title: "Sleep disorders", text: "Our team is working on sleep disorders." },
  { icon: "📱", title: "Mobile health applications", text: "Designing apps for education and care." },
  { icon: "🩺", title: "Clinical decision support", text: "Intelligent systems that assist physicians in making decisions, such as cancer diagnosis support.",
    link: { label: "Try Valva, my diabetes risk calculator", url: "https://valva.shinyapps.io/valva-diabetes-risk-calculator/" } },
];

export default function GeneEnvironment() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % environments.length), 3500);
    return () => clearInterval(timer);
  }, [auto]);

  const env = environments[active];

  return (
    <div className="ge">
      <style>{`
        .ge{background:#10231f;color:#fff;padding:72px 24px}
        .ge section{max-width:960px;margin:0 auto}
        .ge h2{font-size:clamp(28px,5vw,48px);line-height:1.15;margin:0 0 12px}
        .ge h3{font-size:22px;margin:0 0 6px}
        .ge p{line-height:1.6;max-width:62ch}
        .ge svg{width:100%;height:auto;margin:24px 0}
        .ge svg *{transition:stroke .6s,fill .6s}
        .ge button{font:inherit;color:#fff;background:none;border:2px solid #ffffff55;border-radius:99px;padding:10px 20px;margin:0 8px 8px 0;cursor:pointer}
        .ge button[aria-pressed="true"]{background:#fff;color:#10231f}
        .ge .cards{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-top:32px}
        .ge article{background:#ffffff12;border-radius:20px;padding:28px}
        .ge .icon{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:#fff;font-size:36px;margin-bottom:16px}
        .ge a{color:#ffc857;text-decoration:underline}
      `}</style>

      <section>
        <h2>We all carry potential. Environment helps it show.</h2>
        <p>Choose an environment and watch a different part of the same DNA light up. This is an illustration, not real genetic data.</p>

        <svg viewBox="0 0 660 160" role="img" aria-label={`${env.name}: ${env.talent}`}>
          {Array.from({ length: 13 }, (_, i) => {
            const x = 30 + i * 50;
           const y = Math.round(80 + Math.sin(i * 0.8) * 55);
            const y2 = 160 - y;
            const on = env.lit.includes(i);
            const c = on ? env.color : "#4a5a82";
            return (
              <g key={i}>
                <line x1={x} y1={y} x2={x} y2={y2} stroke={c} strokeWidth={on ? 6 : 3} />
                <circle cx={x} cy={y} r={on ? 12 : 8} fill={c} />
                <circle cx={x} cy={y2} r={on ? 12 : 8} fill={c} />
              </g>
            );
          })}
        </svg>

        {environments.map((e, i) => (
          <button key={e.name} aria-pressed={i === active} onClick={() => { setActive(i); setAuto(false); }}>
            {e.name}
          </button>
        ))}
        <h3 style={{ color: env.color, marginTop: 16 }}>{env.talent}</h3>
        <h3 style={{ marginTop: 32 }}>Why “you gene it”?</h3>
        <p>
          We named our group yougeneit because we believe you can grow into a future talent. Our big goal is to help people’s genetic potential get past environmental and economic barriers.
        </p>
        <p>
          As a future supervisor, I want to help people discover strengths they did not know they had. My background is in biology, genetics, medical genetics and oncology.
        </p>
      </section>

      <section style={{ marginTop: 72 }}>
        <h2>Future directions of our team</h2>
        <div className="cards">
          {directions.map((d) => (
            <article key={d.title}>
              <span className="icon" aria-hidden="true">{d.icon}</span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
              {d.link && <a href={d.link.url} target="_blank" rel="noreferrer">{d.link.label}</a>}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
