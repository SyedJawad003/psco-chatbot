import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2025: 26th Annual Cancer Congress | PSCO",
  description:
    "Explore the 26th Annual Cancer Congress hosted by PSCO in Multan, 21–23 February 2025.",
};

const conferenceHighlights = [
  "International Faculty",
  "Pre-Conference Workshops by International Experts",
  "State of the Art Lectures",
  "Visit to Derawar Fort & Desert Safari",
  "Social Evening and Gala Night",
  "Scientific Exhibitions",
];

const secretariatPhones = ["0300 8639899", "0300 6364773", "0300 9685963"];

export default function Onco2025Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2025: 26th Annual Cancer Congress" />
      <main className="site-main directory-main onco-archive-main">
        <div className="main-inner">
          <div className="directory-page onco-archive-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2025</span>
            </nav>

            <header className="onco-archive-hero">
              <div className="onco-archive-copy">
                <span className="onco-archive-kicker">Pakistan Society of Clinical Oncology presents</span>
                <h1><span>ONCO</span> 2025</h1>
                <p className="onco-archive-subtitle">26th Annual Cancer Congress</p>
                <p className="onco-archive-tagline">Hope in the face of adversity.</p>
                <div className="onco-archive-meta">
                  <span><strong>21–23</strong> February 2025</span>
                  <span>DHA Rumanza · PC Hotel · Multan</span>
                </div>
                <Link className="button onco-archive-cta" href="/onco-2025-media">
                  Explore the photo gallery <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="onco-archive-mark" aria-hidden="true">26<small>TH</small></div>
            </header>

            <section className="onco-poster-section" aria-labelledby="onco-poster-title">
              <div className="onco-poster-heading">
                <div>
                  <span className="onco-archive-section-label">Congress archive</span>
                  <h2 id="onco-poster-title">The official congress poster</h2>
                </div>
                <span className="onco-poster-year">Multan · 2025</span>
              </div>
              <figure className="onco-poster-frame">
                <Image
                  src="/images/onco-2025/congress-poster.png"
                  alt="ONCO 2025 26th Annual Cancer Congress poster, including congress highlights, organizing committee, venue, abstract deadline, and secretariat contacts"
                  fill
                  sizes="(max-width: 900px) 100vw, 78vw"
                  priority
                />
              </figure>
            </section>

            <section className="onco-agenda-section" aria-labelledby="onco-2025-agenda-title">
              <div className="onco-agenda-heading">
                <div>
                  <span className="onco-archive-section-label">Program and people</span>
                  <h2 id="onco-2025-agenda-title">Scientific Agenda</h2>
                </div>
                <a
                  className="onco-agenda-button"
                  href="/documents/Final-26th-PSCO-Multan-Scientific-Program-16-02-25.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Scientific Agenda PDF <span aria-hidden="true">↗</span>
                </a>
              </div>
            </section>

            <div className="onco-archive-lower">
              <section className="onco-highlights-panel" aria-labelledby="onco-highlights-title">
                <span className="onco-archive-section-label">Three days of learning and connection</span>
                <h2 id="onco-highlights-title">Congress highlights</h2>
                <ul>
                  {conferenceHighlights.map((highlight, index) => (
                    <li key={highlight}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </section>
              <aside className="onco-secretariat-card" aria-labelledby="onco-secretariat-title">
                <span className="onco-archive-section-label">Pakistan Society of Clinical Oncology</span>
                <h2 id="onco-secretariat-title">Conference Secretariat</h2>
                <address>
                  7-Layers Colony,<br />
                  Khaneval Road, near Old Octroi #9,<br />
                  Multan
                </address>
                <a href="mailto:onco2025multan@gmail.com">onco2025multan@gmail.com</a>
                <div className="onco-secretariat-phones">
                  {secretariatPhones.map((phone) => (
                    <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>{phone}</a>
                  ))}
                </div>
              </aside>
            </div>

            <section className="onco-related-event" aria-labelledby="onco-related-event-title">
              <div>
                <span className="onco-archive-section-label">Explore another PSCO event</span>
                <h2 id="onco-related-event-title">Shaukat Khanum Cancer Symposium 2026 (Hybrid Meeting)</h2>
              </div>
              <Link className="button button-primary onco-related-event-button" href="/shaukat-khanum-symposium">
                View symposium <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
