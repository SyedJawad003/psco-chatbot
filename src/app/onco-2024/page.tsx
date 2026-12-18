import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2024 | PSCO",
  description:
    "Explore the 25th Annual Cancer Congress, ONCO 2024, including its scientific agenda, committees, and conference highlights.",
};

const scientificCommittee = [
  "Brig Humera Mahmood",
  "Dr. Nadeem Pervez",
  "Lt. Col. Salman Arif",
  "Dr. Asif Masood",
];

const organizingCommittee = [
  "Dr. Mohammad Faheem",
  "Brig Ahsan Mahmood",
];

const congressHighlights = [
  {
    number: "01",
    title: "ONCO 2024 Agenda",
    description:
      "Discover the comprehensive agenda of ONCO 2024, featuring insightful sessions led by renowned international speakers, covering the latest advancements and breakthroughs in oncology. The complete ONCO 2024 AGENDA will be available here soon.",
  },
  {
    number: "02",
    title: "Abstract Submission",
    description:
      "Present your research and findings to a global audience by submitting your abstract for ONCO 2024. Showcase your contributions to the field and contribute to the advancement of oncology knowledge.",
  },
  {
    number: "03",
    title: "ONCO 2024 Significance",
    description:
      "Join us at ONCO 2024 and be part of a transformative event that shapes the future of oncology. Gain insights into emerging trends, explore new research, and contribute to the global fight against cancer.",
  },
  {
    number: "04",
    title: "International Speakers",
    description:
      "Engage with leading experts from across the globe as they share their expertise and perspectives on various facets of oncology, offering valuable insights and fostering collaboration.",
  },
  {
    number: "05",
    title: "Poster Awards",
    description:
      "Participate in the Poster Awards competition and stand a chance to be recognized for your outstanding research and innovative ideas. Elevate your profile and gain recognition among peers and industry experts.",
  },
  {
    number: "06",
    title: "ONCO 2024 Venue",
    description:
      "Experience the dynamic atmosphere of ONCO 2024 at our state-of-the-art venue, designed to facilitate networking, learning, and collaboration among oncology professionals from around the world.",
  },
];

export default function Onco2024Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2024: 25th Annual Cancer Congress" />
      <main className="site-main directory-main onco-2024-main">
        <div className="main-inner">
          <div className="directory-page onco-2024-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2024</span>
            </nav>

            <header className="onco-2024-hero">
              <span className="onco-2024-kicker">Pakistan Society of Clinical Oncology</span>
              <h1>ONCO <span>2024</span></h1>
              <p>25th Annual Cancer Congress</p>
              <div className="onco-2024-hero-foot">
                <span>Science · Collaboration · Progress</span>
                <span className="onco-2024-watermark" aria-hidden="true">25</span>
              </div>
            </header>

            <section className="onco-2024-poster-section" aria-labelledby="onco-2024-poster-title">
              <div className="onco-2024-section-heading">
                <div>
                  <span className="onco-2024-kicker">Congress archive</span>
                  <h2 id="onco-2024-poster-title">The official ONCO 2024 poster</h2>
                </div>
                <span className="onco-2024-poster-date">March 1–3, 2024</span>
              </div>
              <figure className="onco-2024-poster-frame">
                <Image
                  src="/images/onco-2024/onco-2024-congress-poster.png"
                  alt="ONCO 2024 25th Annual Cancer Congress poster with the theme Pursuing Horizons in Oncology and dates March 1–3"
                  fill
                  sizes="(max-width: 900px) 100vw, 78vw"
                  priority
                />
              </figure>
            </section>

            <section className="onco-2024-agenda" aria-labelledby="onco-2024-agenda-title">
              <div className="onco-2024-section-heading">
                <div>
                  <span className="onco-2024-kicker">Program and people</span>
                  <h2 id="onco-2024-agenda-title">Scientific Agenda</h2>
                </div>
                <a
                  className="onco-2024-agenda-button"
                  href="/documents/scientific-program-onco-2024.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Scientific Agenda PDF <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="onco-2024-committee-grid">
                <article className="onco-2024-committee-card">
                  <span className="onco-2024-card-index">01 / COMMITTEE</span>
                  <h3>Scientific Committee</h3>
                  <ul>
                    {scientificCommittee.map((name) => <li key={name}>{name}</li>)}
                  </ul>
                </article>
                <article className="onco-2024-committee-card">
                  <span className="onco-2024-card-index">02 / COMMITTEE</span>
                  <h3>Organizing Committee</h3>
                  <ul>
                    {organizingCommittee.map((name) => <li key={name}>{name}</li>)}
                  </ul>
                </article>
              </div>
            </section>

            <section className="onco-2024-mission" aria-label="About PSCO and the congress">
              <span className="onco-2024-kicker">A national forum with a global outlook</span>
              <p>
                PSCO brings together a diverse international community of Clinical
                Oncologists, Radiation oncologists, Medical oncologists, Medical
                physicists and other healthcare professionals to encourage
                communication and interactive networking amongst one another, as
                well as to exchange first-hand scientific and research information
                on the latest developments in the field of Oncology. As the field
                of Oncology continues to develop with increased studies, research,
                and new technologies, the aim of the PSCO is to broaden the scope
                of this unique National forum and to gather an audience interested
                in Clinical Oncology, Surgery, Radiology, Pathology, and
                multidisciplinary management of cancer patients related topics
                during the annual conference and Exhibition. By changing the
                venue location each time, the PSCO conference and Exhibition
                provides not only a platform for scientific knowledge exchange,
                but also an instrument for establishing sustainable National /
                International collaborations between the participants.
              </p>
            </section>

            <section className="onco-2024-highlights" aria-labelledby="onco-2024-highlights-title">
              <div className="onco-2024-section-heading onco-2024-highlights-heading">
                <div>
                  <span className="onco-2024-kicker">Explore the congress</span>
                  <h2 id="onco-2024-highlights-title">Complete Scientific Agenda</h2>
                </div>
              </div>
              <div className="onco-2024-highlight-grid">
                {congressHighlights.map((highlight) => (
                  <article className="onco-2024-highlight-card" key={highlight.title}>
                    <span>{highlight.number}</span>
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="onco-related-event" aria-labelledby="young-women-forum-link-title">
              <div>
                <span className="onco-archive-section-label">Explore another PSCO event</span>
                <h2 id="young-women-forum-link-title">Managing Breast Cancer in Young Women</h2>
              </div>
              <Link className="button button-primary onco-related-event-button" href="/managing-breast-cancer-young-women">
                View the forum <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
