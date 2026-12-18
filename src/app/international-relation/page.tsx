import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "International Relation | ONCO 2023 | PSCO",
  description:
    "Explore PSCO's international oncology partnerships, professional exchange and relationships with global cancer organizations.",
};

const partners = [
  "European Society of Medical Oncology – Asia (ESMO-Asia)",
  "Federation of Asian Radiation Oncologists (FARO)",
  "North America Association of Pakistani Doctors",
];

const forumPhotos = [
  {
    src: "/images/psco-relationship/forum-delegate.png",
    alt: "A PSCO representative speaking at an international oncology forum",
  },
  {
    src: "/images/psco-relationship/forum-meeting.png",
    alt: "Oncology professionals meeting at an international forum",
  },
  {
    src: "/images/psco-relationship/international-partners.png",
    alt: "International oncology colleagues gathered together",
  },
  {
    src: "/images/psco-relationship/partner-delegation.png",
    alt: "A delegation of oncology professionals at a conference",
  },
  {
    src: "/images/psco-relationship/partner-exchange.png",
    alt: "Oncology delegates exchanging ideas at an international meeting",
  },
  {
    src: "/images/psco-relationship/forum-portrait.png",
    alt: "A PSCO delegate taking part in an international meeting",
  },
];

export default function InternationalRelationPage() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2023" />
      <main className="site-main directory-main international-relation-main">
        <div className="main-inner">
          <div className="directory-page international-relation-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/onco-2023">ONCO 2023</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">International Relation</span>
            </nav>

            <header className="international-relation-hero">
              <div className="international-relation-hero-copy">
                <span className="international-relation-eyebrow">
                  ONCO 2023 · Global collaboration
                </span>
                <h1>Stronger connections.<br />Better cancer care.</h1>
                <p>
                  PSCO is committed to relationships with international cancer
                  organizations that advance cancer care and patient management.
                  Together, we can build expertise and open new opportunities for
                  oncology professionals.
                </p>
                <Link className="international-relation-hero-link" href="#international-forums">
                  Explore our connections <span aria-hidden="true">↓</span>
                </Link>
              </div>
              <div className="international-relation-hero-art" aria-hidden="true">
                <span className="international-relation-orbit international-relation-orbit-one" />
                <span className="international-relation-orbit international-relation-orbit-two" />
                <span className="international-relation-hero-mark">PSCO<br /><span>GLOBAL</span></span>
                <span className="international-relation-hero-caption">Knowledge shared<br />across borders</span>
              </div>
              <div className="international-relation-hero-foot">
                <span>Partnership · Learning · Opportunity</span>
                <span>Pakistan Society of Clinical Oncology</span>
              </div>
            </header>

            <section className="international-relation-mission" aria-labelledby="international-relation-mission-title">
              <div className="international-relation-section-label">
                <span>01</span>
                <span>Why we connect</span>
              </div>
              <div className="international-relation-mission-copy">
                <h2 id="international-relation-mission-title">
                  Building expertise, together.
                </h2>
                <p>
                  Through international relationships, PSCO supports the
                  development of expert human resources and creates opportunities
                  for overseas placements and training. These connections help
                  oncologists stay current with advances in oncology practice and
                  the evolving requirements of patient care.
                </p>
                <p>
                  We are committed to developing further associations, especially
                  those that can support regions with limited resources.
                </p>
              </div>
            </section>

            <section className="international-relation-partners" aria-labelledby="international-relation-partners-title">
              <div className="international-relation-partners-heading">
                <div>
                  <span className="international-relation-eyebrow">Our international network</span>
                  <h2 id="international-relation-partners-title">Working across borders.</h2>
                </div>
                <p>
                  We value the exchange of knowledge and collaboration with
                  organizations advancing oncology around the world.
                </p>
              </div>
              <ul className="international-relation-partner-list">
                {partners.map((partner, index) => (
                  <li key={partner}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{partner}</strong>
                    <span className="international-relation-partner-arrow" aria-hidden="true">↗</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="international-relation-gallery" id="international-forums" aria-labelledby="international-relation-gallery-title">
              <div className="international-relation-gallery-heading">
                <div>
                  <span className="international-relation-eyebrow">Shared experience, lasting impact</span>
                  <h2 id="international-relation-gallery-title">PSCO Relationship with International Forums</h2>
                </div>
              </div>
              <p className="international-relation-gallery-caption">
                At the inaugural session of SFO. Representing Pakistan and giving
                speech as Vice President of SFO.
              </p>
              <div className="international-relation-photo-grid">
                {forumPhotos.map((photo) => (
                  <figure className="international-relation-photo" key={photo.src}>
                    <div className="international-relation-photo-frame">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 600px) 126px, (max-width: 900px) 140px, 16vw"
                      />
                    </div>
                  </figure>
                ))}
              </div>
            </section>

            <div className="international-relation-back-link">
              <Link href="/onco-2023">← Return to ONCO 2023</Link>
            </div>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
