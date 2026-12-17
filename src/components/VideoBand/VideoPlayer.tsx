"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

const VIDEO_SRC = "/video/ad.mp4";
const PHONE_QUERY = "(max-width: 767px)";

export default function VideoPlayer({ poster, captions }: { poster?: string; captions?: string }) {
  const [playing, setPlaying] = useState(false);
  const [inline, setInline] = useState(true);
  const video = useRef<HTMLVideoElement>(null);

  // The <video> is only created on click, so no video bytes load before then.
  function play() {
    const onPhone = window.matchMedia(PHONE_QUERY).matches;
    // Rendered synchronously so play() still counts as part of the click.
    flushSync(() => {
      setInline(!onPhone);
      setPlaying(true);
    });
    const element = video.current;
    if (!element) return;
    element.focus();
    // If the browser refuses, the native controls are there to start it.
    element.play().catch(() => {});
    // iOS goes full screen by itself without playsInline; other phones need asking.
    if (onPhone) element.requestFullscreen?.().catch(() => {});
  }

  return (
    <div className="relative aspect-video min-w-0 overflow-hidden rounded-2xl border border-line bg-[var(--color-midnight)]">
      {playing ? (
        <video ref={video} src={VIDEO_SRC} poster={poster} controls playsInline={inline} preload="none" className="h-full w-full">
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
        </video>
      ) : (
        <>
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster} alt="" className="h-full w-full object-cover" />
          )}
          <button
            type="button"
            onClick={play}
            aria-label="Play video"
            className="absolute left-1/2 top-1/2 -ml-[38px] -mt-[38px] flex h-[76px] w-[76px] items-center justify-center rounded-full bg-amber"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="var(--color-midnight)" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </button>
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-[var(--color-midnight)] px-2 py-1 text-[13px] font-semibold tabular-nums text-[#f8f9fa]">
            0:27
          </span>
        </>
      )}
    </div>
  );
}
