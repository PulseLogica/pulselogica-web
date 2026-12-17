import { existsSync } from "node:fs";
import path from "node:path";
import { BOOK_STRATEGY_SESSION_URL } from "@/lib/constants";
import VideoPlayer from "./VideoPlayer";

const BULLETS = ["Why everything runs through you", "Where the process breaks", "How we build a system that runs without you"];

// The poster and captions appear on the next build after their files are added.
const hasPublicFile = (file: string) => existsSync(path.join(process.cwd(), "public", file));

export default function VideoBand() {
  return (
    <section id="video" className="border-t border-line bg-alt">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-14 md:px-8 min-[900px]:grid-cols-[7fr_5fr] min-[900px]:py-[88px] xl:px-20">
        <VideoPlayer
          poster={hasPublicFile("video/poster.jpg") ? "/video/poster.jpg" : undefined}
          captions={hasPublicFile("video/ad.vtt") ? "/video/ad.vtt" : undefined}
        />

        <div className="min-w-0">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-sec">Watch first</p>
          <h2 className="text-[clamp(26px,3vw,36px)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
            Watch the 27-second version.
          </h2>
          <p className="mt-4 text-[17px] leading-[1.5] text-sec">
            The owner problem, and how we fix it, in under half a minute.
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {BULLETS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-[1.45] text-ink">
                <span className="mt-px flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-amber" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--color-midnight)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 6.2 5 8.5l4.5-5" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a href={BOOK_STRATEGY_SESSION_URL} className="mt-6 inline-flex min-h-[44px] items-center text-base font-semibold text-ink">
            <span className="border-b-2 border-amber pb-1">
              Ready now? Take the 2-minute Pulse&nbsp;Check&nbsp;<span aria-hidden="true">→</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
