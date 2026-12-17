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
    <section
      id="backs"
      aria-labelledby="backs-label"
      className="scroll-mt-24 max-w-[1440px] mx-auto px-4 md:px-8 xl:px-20 pt-14 pb-24"
    >
      <p id="backs-label" className="mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-sec">
        What backs this up
      </p>
      <ol className="border-b border-line">
        {PROOF_POINTS.map((point) => (
          <li key={point.number} className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-line py-[22px]">
            <span className="flex-[0_0_56px]">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--tile-bg)] text-[14px] font-semibold tracking-[0.06em] text-[var(--tile-fg)]">
                {point.number}
              </span>
            </span>
            <h3 className="min-w-0 flex-[1_1_320px] text-[22px] font-semibold leading-[1.25] tracking-[-0.01em]">
              {point.claim}
            </h3>
            <p className="min-w-0 flex-[1_1_300px] text-base leading-[1.5] text-sec">{point.meaning}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
