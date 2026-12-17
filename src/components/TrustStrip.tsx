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
    <section className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-20 pt-14 pb-24">
      <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-sec">What backs this up</p>
      <ol>
        {PROOF_POINTS.map((point) => (
          <li
            key={point.number}
            className="flex flex-wrap items-baseline gap-x-8 gap-y-3 py-7 border-t border-line last:border-b"
          >
            <span className="flex-[0_0_56px] text-[15px] font-semibold tracking-[0.12em] text-num">{point.number}</span>
            <span className="min-w-0 flex-[1_1_360px] text-[30px] font-semibold leading-[1.2] tracking-[-0.01em]">
              {point.claim}
            </span>
            <span className="min-w-0 flex-[1_1_320px] text-[18px] leading-[1.5] text-sec">{point.meaning}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
