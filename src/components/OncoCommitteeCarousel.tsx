"use client";

import Image from "next/image";
import { useRef, useState, type UIEvent } from "react";

type Committee = {
  title: string;
  names: string[];
};

export function OncoCommitteeCarousel({
  committees,
  womenInOncology,
}: {
  committees: Committee[];
  womenInOncology: string[];
}) {
  const slideCount = committees.length + 1;
  const carouselRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  function handleScroll(event: UIEvent<HTMLElement>) {
    const container = event.currentTarget;
    const slide = Math.round(container.scrollLeft / container.clientWidth);
    setActiveSlide(Math.min(slideCount - 1, Math.max(0, slide)));
  }

  function moveSlide(direction: -1 | 1) {
    const container = carouselRef.current;
    if (!container) return;

    const nextSlide = Math.min(slideCount - 1, Math.max(0, activeSlide + direction));
    container.scrollLeft = nextSlide * container.clientWidth;
    setActiveSlide(nextSlide);
  }

  return (
    <>
      <div className="onco-committee-controls">
        <p className="onco-scroll-hint" id="onco-committees-hint">
          Swipe or use the arrows to explore all committees
        </p>
        <nav className="onco-committee-arrows" aria-label="Committee slides">
          <button
            type="button"
            aria-label="Previous committee slide"
            onClick={() => moveSlide(-1)}
            disabled={activeSlide === 0}
          >
            <span aria-hidden="true">←</span>
          </button>
          <span className="onco-slide-count" aria-live="polite">
            {activeSlide + 1} / {slideCount}
          </span>
          <button
            type="button"
            aria-label="Next committee slide"
            onClick={() => moveSlide(1)}
            disabled={activeSlide === slideCount - 1}
          >
            <span aria-hidden="true">→</span>
          </button>
        </nav>
      </div>
      <section
        ref={carouselRef}
        className="onco-committees"
        aria-label="ONCO 2026 committees and initiatives"
        aria-describedby="onco-committees-hint"
        onScroll={handleScroll}
        tabIndex={0}
      >
        {committees.map((committee, index) => (
          <article className="onco-feature-card" key={committee.title}>
            <div className="onco-feature-copy">
              <span className="onco-section-number">0{index + 1}</span>
              <h2>{committee.title}</h2>
              <ul>
                {committee.names.map((name) => <li key={name}>{name}</li>)}
              </ul>
            </div>
            <figure className="onco-committee-poster-wrap">
              <Image
                className="onco-committee-poster"
                src={index === 0
                  ? "/images/onco-2026/organizing-committee.png"
                  : "/images/onco-2026/scientific-committee.png"}
                alt={`ONCO 2026 ${committee.title.toLowerCase()} poster`}
                width={425}
                height={568}
              />
            </figure>
          </article>
        ))}
        <article className="onco-feature-card" aria-labelledby="onco-women-title">
          <div className="onco-feature-copy">
            <span className="onco-section-number">03</span>
            <span className="onco-kicker">PSCO initiative</span>
            <h2 id="onco-women-title">Women in Oncology</h2>
            <p>
              Celebrating the leadership and contribution of women in
              oncology through the PSCO Women for Oncology initiative.
            </p>
            <ul className="onco-women-list">
              {womenInOncology.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>
          <figure className="onco-women-poster-wrap">
            <Image
              className="onco-women-poster"
              src="/images/onco-2026/women-in-oncology.png"
              alt="PSCO Women for Oncology initiative poster featuring Dr. Humera Mahmood and the committee"
              width={425}
              height={568}
            />
            <figcaption>PSCO “Women for Oncology” initiative</figcaption>
          </figure>
        </article>
      </section>
    </>
  );
}
