"use client";

import { useState, type KeyboardEvent } from "react";

type SlideDirection = "next" | "previous";

type EducationProgram = {
  number: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
};

type LearningProgramCarouselProps = {
  programs: EducationProgram[];
};

export function LearningProgramCarousel({ programs }: LearningProgramCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<SlideDirection>("next");

  const showProgram = (index: number, nextDirection: SlideDirection) => {
    setDirection(nextDirection);
    setActiveIndex((index + programs.length) % programs.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showProgram(activeIndex - 1, "previous");
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showProgram(activeIndex + 1, "next");
    }
  };

  const previous = programs[(activeIndex - 1 + programs.length) % programs.length];
  const active = programs[activeIndex];
  const next = programs[(activeIndex + 1) % programs.length];

  return (
    <div
      className="learning-program-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="PSCO education programs"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <button
        className={`learning-program-preview is-previous enter-${direction}`}
        key={`previous-${previous.number}`}
        type="button"
        onClick={() => showProgram(activeIndex - 1, "previous")}
        aria-label={`Show ${previous.title}`}
      >
        <span className="learning-program-number">{previous.number}</span>
        <span className="learning-program-preview-title">{previous.title}</span>
        <span className="learning-program-preview-hint">Previous program</span>
      </button>

      <article
        className={`learning-program-card is-active enter-${direction}`}
        key={active.number}
        aria-live="polite"
        aria-label={`Program ${active.number} of ${programs.length}: ${active.title}`}
      >
        <span className="learning-program-number">{active.number}</span>
        <h3>{active.title}</h3>
        {active.paragraphs?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {active.list && (
          <ul>
            {active.list.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}
      </article>

      <button
        className={`learning-program-preview is-next enter-${direction}`}
        key={`next-${next.number}`}
        type="button"
        onClick={() => showProgram(activeIndex + 1, "next")}
        aria-label={`Show ${next.title}`}
      >
        <span className="learning-program-number">{next.number}</span>
        <span className="learning-program-preview-title">{next.title}</span>
        <span className="learning-program-preview-hint">Next program</span>
      </button>

      <div className="learning-program-controls" aria-label="Program navigation">
        <button
          type="button"
          onClick={() => showProgram(activeIndex - 1, "previous")}
          aria-label="Previous education program"
        >
          <span aria-hidden="true">←</span>
        </button>
        <span className="learning-program-count" aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")}
          <span aria-hidden="true"> / </span>
          {String(programs.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => showProgram(activeIndex + 1, "next")}
          aria-label="Next education program"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
