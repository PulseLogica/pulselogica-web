const PROOF_POINTS = [
  {
    number: "01",
    claim: "Tested on our own company first",
    meaning: "We were the bottleneck. We fixed it before we offered the fix.",
  },
  { number: "02", claim: "A person checks every project", meaning: "Not only a tool." },
  {
    number: "03",
    claim: "Built on a published AI framework",
    meaning: "A clear way to decide where AI helps.",
  },
];

export default function TrustStrip() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-20 pt-16 pb-4">
      <h2 className="mb-10 text-[clamp(28px,3.6vw,40px)] font-semibold leading-[1.15] tracking-[-0.02em]">
        What backs this up
      </h2>
      <ol className="flex flex-col gap-10 md:gap-8">
        {PROOF_POINTS.map((point) => (
          <li
            key={point.number}
            className="grid grid-cols-[40px_1fr] items-baseline gap-x-4 gap-y-2 md:grid-cols-[56px_1fr_1fr] md:gap-x-8"
          >
            <span className="text-base font-semibold tabular-nums text-num">{point.number}</span>
            <h3 className="text-[clamp(21px,2.2vw,28px)] font-semibold leading-[1.25] tracking-[-0.01em]">
              {point.claim}
            </h3>
            <p className="col-start-2 max-w-[52ch] text-[17px] leading-[1.55] text-sec md:col-start-3">
              {point.meaning}
            </p>
          </li>
        ))}
      </ol>
      <a
        href="#phases"
        aria-label="See how it works"
        className="scroll-cue mx-auto mt-12 flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
