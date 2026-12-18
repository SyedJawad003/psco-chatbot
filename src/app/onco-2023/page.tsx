import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { onco2023Agenda } from "@/data/onco2023Agenda";

export const metadata: Metadata = {
  title: "ONCO 2023 | PSCO",
  description:
    "Explore ONCO 2023, PSCO's 24th Annual Cancer Congress held February 24–26 at Nishat Hotel, Johar Town, Lahore, and browse the complete scientific agenda.",
};

const congressLinks = [
  {
    label: "International Relation",
    href: "/international-relation",
  },
  {
    label: "Abstract",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSdNWy057FH9qkwuHtPOjWJ28jTjnviOxgAacOYBunmkibzeLQ/viewform?usp=dialog",
  },
  {
    label: "ONCO Committees",
    href: "/onco-committees",
  },
  {
    label: "Venue",
    href: "/venue",
  },
  {
    label: "Sponsorship Opportunities",
    href: "/sponsorship-opportunities",
  },
];

export default function Onco2023Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2023: 24th Annual Cancer Congress" />
      <main className="site-main directory-main onco-2023-main">
        <div className="main-inner">
          <div className="directory-page onco-2023-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>PSCO Past Events</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2023</span>
            </nav>

            <header className="onco-2023-hero">
              <span className="onco-2023-kicker">Pakistan Society of Clinical Oncology</span>
              <h1>ONCO <span>2023</span></h1>
              <p>24th Annual Cancer Congress</p>
              <div className="onco-2023-hero-footer">
                <span>February 24–26, 2023 · Lahore, Pakistan</span>
                <span className="onco-2023-hero-mark" aria-hidden="true">24</span>
              </div>
            </header>

            <section className="onco-2023-event-showcase" aria-label="ONCO 2023 event poster and details">
              <figure className="onco-2023-poster-frame">
                <Image
                  src="/images/onco-2023-congress-poster.png"
                  alt="Official poster for ONCO 2023, the 24th Annual Cancer Congress, held February 24–26 at Nishat Hotel, Johar Town, Lahore"
                  width={768}
                  height={768}
                  priority
                  sizes="(max-width: 700px) 100vw, 560px"
                />
                <figcaption>ONCO 2023 · 24th Annual Cancer Congress</figcaption>
              </figure>

              <div className="onco-2023-event-details">
                <span className="onco-2023-kicker">The congress at a glance</span>
                <h2>Three days advancing cancer care through science and collaboration</h2>
                <p>
                  PSCO welcomed oncology professionals to Lahore for three
                  days of scientific exchange, multidisciplinary learning, and
                  collaboration. The meeting brought together clinical
                  oncologists, researchers, and allied health professionals
                  to share perspectives on progress in cancer care.
                </p>
                <dl>
                  <div>
                    <dt>Dates</dt>
                    <dd>February 24–26, 2023</dd>
                  </div>
                  <div>
                    <dt>Venue</dt>
                    <dd>Nishat Hotel, Johar Town, Lahore</dd>
                  </div>
                  <div>
                    <dt>Congress chair</dt>
                    <dd>Dr. Abubaker Shahid</dd>
                  </div>
                  <div>
                    <dt>PSCO president</dt>
                    <dd>Dr. Mohammad Faheem</dd>
                  </div>
                </dl>
                <a className="onco-2023-agenda-link" href="#onco-2023-program-title">
                  Explore the scientific agenda <span aria-hidden="true">↓</span>
                </a>
              </div>
            </section>

            <section className="onco-2023-introduction" aria-labelledby="onco-2023-intro-title">
              <div className="onco-2023-intro-heading">
                <span className="onco-2023-kicker">A forum for knowledge and connection</span>
                <h2 id="onco-2023-intro-title">A multidisciplinary meeting for the oncology community</h2>
              </div>
              <p>
                The 24th Annual Cancer Congress created a shared space for
                clinicians and researchers to discuss advances across
                oncology. Its three-day program covered multidisciplinary
                cancer care, current research, and emerging developments,
                while connecting colleagues from Pakistan and the wider
                international oncology community.
              </p>
              <nav className="onco-2023-resource-links" aria-label="ONCO 2023 resources">
                {congressLinks.map((item) => item.href.startsWith("/") ? (
                  <Link href={item.href} key={item.label}>
                    {item.label}
                    <span aria-hidden="true">↗</span>
                  </Link>
                ) : (
                  <a href={item.href} key={item.label} target="_blank" rel="noreferrer">
                    {item.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
            </section>

            <section className="onco-2023-program" aria-labelledby="onco-2023-program-title">
              <div className="onco-2023-program-heading">
                <div>
                  <span className="onco-2023-kicker">The full program</span>
                  <div className="onco-2023-program-title-row">
                    <a
                      className="onco-agenda-button"
                      href="/documents/ONCO-2023-AGENDA.pdf"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Scientific Agenda PDF <span aria-hidden="true">↗</span>
                    </a>
                    <h2 id="onco-2023-program-title">Complete Scientific Agenda</h2>
                  </div>
                </div>
                <span className="onco-2023-program-count">03 <span>days</span></span>
              </div>

              <nav className="onco-2023-day-nav" aria-label="Jump to an agenda day">
                {onco2023Agenda.map((day, index) => (
                  <a href={`#onco-2023-day-${index + 1}`} key={day.day}>
                    <span>{day.day}</span>
                    <span>{day.date}</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                ))}
              </nav>

              <div className="onco-2023-days">
                {onco2023Agenda.map((day, dayIndex) => (
                  <section
                    className="onco-2023-day"
                    id={`onco-2023-day-${dayIndex + 1}`}
                    aria-labelledby={`onco-2023-day-title-${dayIndex + 1}`}
                    key={day.day}
                  >
                    <header className="onco-2023-day-heading">
                      <span className="onco-2023-day-number">0{dayIndex + 1}</span>
                      <div>
                        <h3 id={`onco-2023-day-title-${dayIndex + 1}`}>{day.day}</h3>
                        <p>{day.date}</p>
                      </div>
                      <span className="onco-2023-day-rule" aria-hidden="true" />
                    </header>

                    <div className="onco-2023-session-list">
                      {day.blocks.map((block, blockIndex) => (
                        <article
                          className="onco-2023-session"
                          key={`${day.day}-${block.venue}-${block.time}-${blockIndex}`}
                        >
                          <header className="onco-2023-session-header">
                            <span className="onco-2023-session-time">{block.time}</span>
                            <div className="onco-2023-session-details">
                              <span className="onco-2023-session-venue">{block.venue}</span>
                              <h4>{block.title}</h4>
                              {block.panel && (
                                <p><strong>Panel of Experts:</strong> {block.panel}</p>
                              )}
                              {block.moderator && (
                                <p className="onco-2023-moderator">
                                  <strong>Moderator:</strong> {block.moderator}
                                </p>
                              )}
                            </div>
                          </header>

                          {block.entries.length > 0 && (
                            <div className="onco-2023-agenda-entries">
                              {block.entries.map((entry, entryIndex) => {
                                const isMilestone = /^(TEA BREAK|LUNCH & PRAYERS BREAK|DINNER|GALA DINNER|HI-TEA)$/i
                                  .test(entry.presentation);
                                return (
                                  <div
                                    className={`onco-2023-agenda-entry${isMilestone ? " is-milestone" : ""}`}
                                    key={`${entry.time}-${entry.presentation}-${entryIndex}`}
                                  >
                                    <time>{entry.time}</time>
                                    <span className="onco-2023-entry-title">{entry.presentation}</span>
                                    <span className="onco-2023-entry-speaker">{entry.speaker}</span>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
