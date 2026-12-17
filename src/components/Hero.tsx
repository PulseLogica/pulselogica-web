import type { CSSProperties } from "react";
import { BOOK_STRATEGY_SESSION_URL } from "@/lib/constants";

const BULLETS = [
  "A 2-minute check shows where you stand",
  "You get a score and one clear next step",
  "Then a free 30-minute Discovery Call. We explain your results and learn the pain points in your business",
];

const CHIPS = [
  { text: "Who owns this step?", left: 0, top: 10, rotate: -3, delay: 0 },
  { text: "What happens when I\u2019m out?", left: 150, top: 66, rotate: 2, delay: -0.9 },
  { text: "Where is the price list?", left: 10, top: 120, rotate: -1, delay: -1.8 },
  { text: "Why do jobs slip?", left: 190, top: 150, rotate: 3, delay: -2.7 },
  { text: "Who approves this?", left: 40, top: 200, rotate: 2, delay: -3.6 },
  { text: "Is this the right tool?", left: 200, top: 10, rotate: -2, delay: -4.5 },
];

const FLOW_PATHS = ["M70 0 C70 40 230 30 230 66", "M230 0 V66", "M390 0 C390 40 230 30 230 66"];

const PAGE_GUTTER = "px-4 md:px-8 xl:px-20";

function CheckDisc() {
  return (
    <span className="mt-[2px] flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-amber" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--color-midnight)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 6.2 5 8.5l4.5-5" />
      </svg>
    </span>
  );
}

function HeroCopy() {
  return (
    <div className="min-w-0 flex-[1_1_480px] max-w-[600px]">
      <p className="text-sm text-sec mb-5">
        For Philippine SMEs. We help your business run without you in the room.
      </p>
      <h1 className="text-[clamp(40px,9vw,68px)] leading-[1.05] font-bold tracking-[-0.02em]">
        Confusion is expensive.
        <br />
        <span className="hero-clarity">Clarity</span> is free.
      </h1>

      <ul className="mt-8 flex flex-col gap-[14px]">
        {BULLETS.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[18px] leading-[1.45] text-ink">
            <CheckDisc />
            {item}
          </li>
        ))}
      </ul>

      <a
        href={BOOK_STRATEGY_SESSION_URL}
        className="btn-primary glow mt-10 inline-flex items-center gap-2 text-[17px] font-semibold px-7 py-4 rounded-xl"
      >
        Take the 2-minute Pulse Check
        <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

function QuestionChips() {
  return (
    <div role="img" aria-label="Scattered questions an owner asks" className="funnel-chips">
      {CHIPS.map((chip) => (
        <span
          key={chip.text}
          className="funnel-chip"
          style={
            {
              left: chip.left,
              top: chip.top,
              "--r": `${chip.rotate}deg`,
              animationDelay: `${chip.delay}s`,
            } as CSSProperties
          }
        >
          {chip.text}
        </span>
      ))}
    </div>
  );
}

function Funnel() {
  return (
    <div className="min-w-0 w-full flex-[1_1_420px] max-w-[460px] mx-auto lg:mr-0">
      <QuestionChips />
      <svg viewBox="0 0 460 70" className="block w-full h-[70px]" aria-hidden="true">
        {FLOW_PATHS.map((d) => (
          <path key={d} d={d} className="funnel-flow" />
        ))}
      </svg>
      <div className="glow rounded-[18px] bg-amber text-onamber px-[26px] py-[22px] text-center">
        <div className="text-[13px] font-semibold uppercase tracking-[0.14em]">One clear starting point</div>
        <div className="mt-1 text-[24px] font-bold">8 questions. About 2 minutes.</div>
      </div>
    </div>
  );
}

function ScrollCue() {
  return (
    <a
      href="#backs"
      aria-label="See what is below"
      className="scroll-cue sticky bottom-20 md:bottom-4 z-10 mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-ink"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5v14M6 13l6 6 6-6" />
      </svg>
    </a>
  );
}

function PulseDivider() {
  return (
    <div className={`relative max-w-[1440px] mx-auto ${PAGE_GUTTER} flex items-center`} aria-hidden="true">
      <span className="h-[2px] flex-[7] bg-amber" />
      <svg width="56" height="28" viewBox="0 0 56 28" fill="none" className="shrink-0">
        <path d="M0 14H14L21 3L31 25L38 14H56" stroke="var(--color-amber)" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span className="h-[2px] flex-[3] bg-amber" />
    </div>
  );
}

export default function Hero() {
  return (
    <header className="relative overflow-clip">
      <div className="grid-overlay absolute inset-0" aria-hidden="true" />

      <div
        className={`relative max-w-[1440px] mx-auto ${PAGE_GUTTER} pt-12 md:pt-16 xl:pt-[88px] pb-8 flex flex-wrap items-center justify-between gap-14`}
      >
        <HeroCopy />
        <Funnel />
      </div>

      <ScrollCue />
      <PulseDivider />
    </header>
  );
}
