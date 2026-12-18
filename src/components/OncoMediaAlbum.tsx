"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Onco2025MediaImage } from "@/data/onco2025Media";

type OncoMediaAlbumProps = {
  day: number;
  images: Onco2025MediaImage[];
};

export function OncoMediaAlbum({ day, images }: OncoMediaAlbumProps) {
  const laneRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const resumeTimeout = useRef<number | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstGroup = track?.children[0] as HTMLElement | undefined;
    if (!track || !firstGroup) return;

    const updateDuration = () => {
      track.style.setProperty("--onco-media-scroll-duration", `${firstGroup.offsetWidth / 44}s`);
    };
    const observer = new ResizeObserver(updateDuration);
    observer.observe(firstGroup);
    updateDuration();
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (resumeTimeout.current) window.clearTimeout(resumeTimeout.current);
  }, []);

  const pauseForInteraction = () => {
    const track = trackRef.current;
    if (track) track.style.animationPlayState = "paused";
    if (resumeTimeout.current) window.clearTimeout(resumeTimeout.current);
  };

  const resumeAfterWheel = () => {
    if (resumeTimeout.current) window.clearTimeout(resumeTimeout.current);
    resumeTimeout.current = window.setTimeout(() => {
      const track = trackRef.current;
      if (track) track.style.animationPlayState = "running";
    }, 1000);
  };

  const title = `Day ${day}`;
  const albumId = `onco-media-day-${day}`;

  return (
    <section className="onco-media-gallery" aria-labelledby={albumId}>
      <div className="onco-media-gallery-heading">
        <div>
          <span className="onco-media-kicker">Photo album · 0{day} / 03</span>
          <h2 id={albumId}>{title}</h2>
        </div>
        <p>{images.length} photos · moving slowly; hover or scroll to pause</p>
      </div>
      <div
        className="onco-media-lane"
        ref={laneRef}
        role="region"
        aria-label={`ONCO 2025 ${title} photo album`}
        tabIndex={0}
        onPointerDown={pauseForInteraction}
        onPointerUp={resumeAfterWheel}
        onPointerCancel={resumeAfterWheel}
        onWheel={() => {
          pauseForInteraction();
          resumeAfterWheel();
        }}
        onKeyDown={pauseForInteraction}
        onKeyUp={resumeAfterWheel}
      >
        <div className="onco-media-track" ref={trackRef}>
          {[0, 1].map((copy) => (
            <div
              className="onco-media-track-group"
              aria-hidden={copy === 1 ? true : undefined}
              key={copy}
            >
              {images.map((image) => (
                <figure className="onco-media-photo" key={image.src}>
                  <Image
                    src={image.src}
                    alt={copy === 1 ? "" : image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 600px) 78vw, (max-width: 1000px) 40vw, 320px"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
