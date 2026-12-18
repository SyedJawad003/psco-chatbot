"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { spotlightInitiatives } from "@/data/siteData";

export function NewsletterProgramsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "previous">("next");
  const [paused, setPaused] = useState(false);

  const showSlide = useCallback((index: number, nextDirection: "next" | "previous") => {
    setDirection(nextDirection);
    setActiveIndex((index + spotlightInitiatives.length) % spotlightInitiatives.length);
  }, []);

  const showNext = useCallback(() => {
    showSlide(activeIndex + 1, "next");
  }, [activeIndex, showSlide]);

  const showPrevious = useCallback(() => {
    showSlide(activeIndex - 1, "previous");
  }, [activeIndex, showSlide]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(showNext, 5000);
    return () => window.clearInterval(timer);
  }, [paused, showNext]);

  const active = spotlightInitiatives[activeIndex];
  const activeClass = `program-spotlight-${activeIndex + 1}`;

  return (
    <section className="newsletter-programs-section" aria-label="PSCO newsletter and initiatives">
      <article className="newsletter-card">
        <div className="newsletter-image">
          <Image
            src="/images/newsletter.png"
            alt="PSCO Share Newsletter, Summer 2026"
            fill
            sizes="(max-width: 900px) 100vw, 38vw"
          />
        </div>
        <div className="newsletter-copy">
          <p className="eyebrow">PSCO Share · Summer 2026</p>
          <h2>News, ideas and progress from across PSCO.</h2>
          <p>
            Catch up on the latest updates, key highlights and important news
            from the PSCO community. Thank you for being part of our journey.
          </p>
          <Link
            className="button newsletter-button"
            href="/documents/FARO-Summer-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Summer 2026 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>

      <div
        className="initiative-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="PSCO initiatives"
        tabIndex={0}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setPaused(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPrevious();
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showNext();
          }
        }}
      >
        <div className="initiative-carousel-heading">
          <div>
            <p className="eyebrow">Explore PSCO</p>
            <h2>Our initiatives</h2>
          </div>
          <span className="initiative-count" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} <span>/</span> {String(spotlightInitiatives.length).padStart(2, "0")}
          </span>
        </div>

        <article className={`initiative-card ${activeClass} initiative-enter-${direction}`} key={active.title} aria-live="polite">
          <div className={`initiative-cover initiative-cover-${activeIndex + 1}`}>
            <Image
              className="initiative-cover-image"
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 900px) 80vw, 35vw"
              priority={activeIndex === 0}
            />
          </div>
          <div className="initiative-content">
            <p className="initiative-category">{active.category}</p>
            <h3>{active.title}</h3>
            <p className="initiative-description">{active.description}</p>
            <ul className="initiative-highlights">
              {active.highlights.map(([label, description]) => (
                <li key={label}>
                  <strong>{label}:</strong> {description}
                </li>
              ))}
            </ul>
            <div className="initiative-actions">
              <Link
                className="button initiative-button"
                href={active.href}
                target={active.external ? "_blank" : undefined}
                rel={active.external ? "noopener noreferrer" : undefined}
              >
                {active.action} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </article>

        <div className="initiative-controls">
          <div className="initiative-dots" aria-label="Choose an initiative">
            {spotlightInitiatives.map((initiative, index) => (
              <button
                className={`initiative-dot${index === activeIndex ? " is-active" : ""}`}
                key={initiative.title}
                type="button"
                aria-label={`Show ${initiative.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => showSlide(index, index > activeIndex ? "next" : "previous")}
              />
            ))}
          </div>
          <div className="initiative-arrows">
            <button type="button" aria-label="Previous initiative" onClick={showPrevious}>←</button>
            <button type="button" aria-label="Next initiative" onClick={showNext}>→</button>
          </div>
        </div>
        <p className="initiative-keyboard-hint">Use ← and → keys to browse</p>
      </div>
    </section>
  );
}
