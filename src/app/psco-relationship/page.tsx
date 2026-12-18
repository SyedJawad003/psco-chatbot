import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "PSCO Relationship | PSCO",
  description:
    "Learn how PSCO builds international partnerships and collaborates to advance oncology education and patient care.",
};

const relationshipImages = [
  {
    src: "/images/psco-relationship/forum-delegate.png",
    alt: "PSCO representative speaking at an international oncology forum",
    caption: "Representing Pakistan at an international forum",
  },
  {
    src: "/images/psco-relationship/forum-meeting.png",
    alt: "Oncology leaders gathered for a partner meeting",
    caption: "Building professional connections",
  },
  {
    src: "/images/psco-relationship/international-partners.png",
    alt: "Oncology professionals meeting international colleagues",
    caption: "Learning through shared experience",
  },
  {
    src: "/images/psco-relationship/partner-delegation.png",
    alt: "Delegates from oncology organizations meeting together",
    caption: "A community of international partners",
  },
  {
    src: "/images/psco-relationship/partner-exchange.png",
    alt: "Oncology delegates gathered at an international conference",
    caption: "Exchanging knowledge across borders",
  },
  {
    src: "/images/psco-relationship/forum-portrait.png",
    alt: "PSCO delegate attending an international meeting",
    caption: "Taking part in global dialogue",
  },
];

const partnerGroups = [
  {
    number: "01",
    label: "Member societies",
    partners: [
      "Federation of Asian Radiation Oncologists (FARO)",
      "SAARC Federation of Oncologists (SFO)",
    ],
  },
  {
    number: "02",
    label: "Endorsing societies",
    partners: [
      "European Society of Medical Oncology – Asia (ESMO-Asia)",
      "Middle East Society for Radiation Oncology (MESTRO)",
    ],
  },
  {
    number: "03",
    label: "Strong collaborators",
    partners: [
      "Indonesian Radiation Oncology Society (IROS)",
      "Japanese Society for Radiation Oncology (JASTRO)",
    ],
  },
];

export default function PscoRelationshipPage() {
  return (
    <>
      <SiteHeader activeLabel="PSCO Relationship" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page relationship-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/research-development">R &amp; D Wing</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">PSCO Relationship</span>
            </nav>
            <header className="directory-hero relationship-hero">
              <span className="directory-kicker">Partnerships without borders</span>
              <h1>Working together<br />for better cancer care.</h1>
              <p>
                PSCO builds relationships with international cancer bodies to
                share knowledge, strengthen expertise and create opportunities
                for oncology professionals.
              </p>
              <div className="directory-hero-foot">
                <span>Shared knowledge. Stronger care. Lasting collaboration.</span>
                <span className="directory-hero-mark" aria-hidden="true">PSCO / GLOBAL</span>
              </div>
            </header>

            <section className="relationship-intro" aria-labelledby="relationship-intro-title">
              <span className="directory-kicker">A global perspective</span>
              <h2 id="relationship-intro-title">PSCO relationship with international forums</h2>
              <p>
                PSCO believes in developing relationships with international
                cancer bodies to contribute to programs that help improve cancer
                care and patient management. Through friendly and cooperative
                partnerships, PSCO works to create opportunities for trainees
                and practicing oncologists to learn from advanced hospitals
                overseas and respond to the evolving needs of patients.
              </p>
              <p>
                These connections support expert development, first-hand
                scientific exchange and a stronger oncology community at home
                and across borders.
              </p>
            </section>

            <section className="relationship-gallery-section" aria-labelledby="relationship-gallery-title">
              <div className="relationship-gallery-heading">
                <div>
                  <span className="directory-kicker">People behind the partnerships</span>
                  <h2 id="relationship-gallery-title">Connections in action.</h2>
                </div>
                <span className="relationship-gallery-count">PSCO · INTERNATIONAL FORUMS</span>
              </div>
              <div className="relationship-gallery">
                {relationshipImages.map((image, index) => (
                  <figure className={`relationship-photo relationship-photo-${index + 1}`} key={image.src}>
                    <div className="relationship-photo-frame">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 600px) 44vw, (max-width: 900px) 30vw, 20vw"
                      />
                      <span className="relationship-photo-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="relationship-partners" aria-labelledby="relationship-partners-title">
              <div className="relationship-partners-heading">
                <span className="directory-kicker">A growing network</span>
                <h2 id="relationship-partners-title">Partners in progress.</h2>
                <p>
                  PSCO’s current connections bring regional and international
                  expertise together through shared professional communities.
                </p>
              </div>
              <div className="relationship-partner-groups">
                {partnerGroups.map((group) => (
                  <article className="relationship-partner-card" key={group.number}>
                    <span>{group.number}</span>
                    <h3>{group.label}</h3>
                    <ul>
                      {group.partners.map((partner) => <li key={partner}>{partner}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
              <p className="relationship-partner-note">
                PSCO continues to welcome associations that help advance expertise
                and improve cancer care for patients with limited resources.
              </p>
            </section>

            <section className="relationship-impact">
              <article>
                <span className="directory-kicker">Public collaboration</span>
                <h2>Working with government.</h2>
                <p>
                  PSCO supports dialogue with federal and provincial health
                  leaders on cancer priorities, including coordinated planning,
                  stronger cancer services and better understanding of cancer
                  needs across the country.
                </p>
                <p>
                  Areas for collaboration include raising awareness of urgent
                  cancer-care needs, supporting the development of cancer
                  centers, and improving cancer-registry information to guide
                  planning and resource allocation.
                </p>
              </article>
              <article>
                <span className="directory-kicker">Responsible partnership</span>
                <h2>Connecting with industry.</h2>
                <p>
                  PSCO welcomes constructive participation from pharmaceutical,
                  medical-device and biomedical partners in activities that
                  benefit clinicians and patients.
                </p>
                <ul>
                  <li>Professional education through conferences, seminars and webinars.</li>
                  <li>Patient and community education, awareness and advocacy.</li>
                  <li>Supportive initiatives that improve access to care and information.</li>
                </ul>
              </article>
            </section>

            <div className="relationship-back-link">
              <Link href="/research-development">← Explore the R &amp; D Wing</Link>
            </div>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
