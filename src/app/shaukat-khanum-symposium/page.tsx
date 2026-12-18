import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Shaukat Khanum Cancer Symposium 2026 | PSCO",
  description:
    "The Shaukat Khanum Cancer Symposium will take place November 6–8, 2026, in Lahore, Pakistan, as a hybrid meeting.",
};

export default function ShaukatKhanumSymposiumPage() {
  return (
    <>
      <SiteHeader activeLabel="23rd Shaukat Khanum Cancer Symposium (Hybrid Meeting)" />
      <main className="site-main directory-main symposium-main">
        <div className="main-inner">
          <div className="directory-page symposium-archive-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Past Events</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Shaukat Khanum Symposium</span>
            </nav>

            <header className="symposium-hero">
              <div className="symposium-hero-copy">
                <span className="onco-archive-section-label">Oncology · Collaboration · Learning</span>
                <h1>Shaukat Khanum Cancer Symposium</h1>
                <p>
                  Where compassion meets innovation: advancing cancer care
                  together through shared learning and collaboration.
                </p>
                <div className="symposium-date-chips">
                  <span>November 6–8, 2026</span>
                  <span>Lahore, Pakistan</span>
                  <span>Hybrid meeting</span>
                </div>
              </div>
              <div className="symposium-year-mark" aria-hidden="true">2026</div>
            </header>

            <section className="symposium-poster-card" aria-labelledby="symposium-poster-title">
              <div className="symposium-poster-heading">
                <div>
                  <span className="onco-archive-section-label">Event archive</span>
                  <h2 id="symposium-poster-title">Symposium poster</h2>
                </div>
                <span className="onco-poster-year">Lahore · 2026</span>
              </div>
              <figure className="symposium-poster-frame">
                <Image
                  src="/images/symposium/shaukat-khanum-2026-poster.png"
                  alt="Shaukat Khanum Cancer Symposium 2026 poster: November 6–8 in Lahore, Pakistan; hybrid meeting"
                  fill
                  sizes="(max-width: 900px) 100vw, 78vw"
                  priority
                />
              </figure>
            </section>

            <section className="symposium-details-grid" aria-label="Symposium information">
              <article className="symposium-info-card">
                <span className="onco-archive-section-label">About the event</span>
                <h2>A hybrid oncology symposium</h2>
                <p>
                  The symposium will take place November 6–8, 2026. Its hybrid
                  format brings oncology professionals together in Lahore and
                  online to advance cancer care through shared learning.
                </p>
              </article>
              <article className="symposium-info-card">
                <span className="onco-archive-section-label">Venue</span>
                <h2>Lahore, Pakistan</h2>
                <p>November 6–8, 2026 · Hybrid meeting</p>
                <Link className="symposium-back-link" href="/onco-2026">
                  Back to ONCO 2026 <span aria-hidden="true">→</span>
                </Link>
              </article>
            </section>

            <section className="onco-related-event" aria-labelledby="onco-2024-related-title">
              <div>
                <span className="onco-archive-section-label">Continue exploring PSCO congresses</span>
                <h2 id="onco-2024-related-title">ONCO 2026: Annual Cancer Congress</h2>
              </div>
              <Link className="button button-primary onco-related-event-button" href="/onco-2026">
                View ONCO 2026 <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
