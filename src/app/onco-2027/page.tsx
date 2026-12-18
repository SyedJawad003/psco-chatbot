import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2027 | PSCO",
  description:
    "Join PSCO for ONCO 2027, the 28th Annual Cancer Congress, January 29–31 in Lahore. Find congress details and industry participation procedures.",
};

const procedures = [
  {
    title: "Timely Compliance with Deadlines",
    content:
      "Please follow all deadlines announced by the ONCO 2027 Secretariat for submissions, registrations, sponsorship and industry participation. Final schedules and submission requirements should be confirmed with the Secretariat.",
  },
  {
    title: "Speaker Sponsorship Requirements",
    content:
      "Sponsored speakers should be relevant subject experts. Speaker profiles, proposed talk titles and related information must be submitted to the Secretariat for review. Scientific content is subject to the congress review process.",
  },
  {
    title: "Faculty Selection",
    content:
      "Coordinate proposed faculty and delegate participation with the ONCO 2027 Secretariat. Faculty invitations and selections are subject to congress approval and availability.",
  },
  {
    title: "Sponsorship for Residents and Medical Officers",
    content:
      "Organizations planning to support residents or medical officers should coordinate with the Secretariat in advance and follow the published registration and sponsorship process.",
  },
  {
    title: "Engagement During Scientific Sessions",
    content:
      "Industry engagement should respect the scientific program. Please avoid activities that disrupt sessions and coordinate suitable engagement times with the congress team.",
  },
  {
    title: "Mandatory Registration",
    content:
      "All industry representatives and sponsored participants should complete the registration process communicated by the Secretariat before attending congress activities.",
  },
  {
    title: "Meal Arrangements",
    content:
      "Meal arrangements and access instructions for registered participants will be shared by the congress organizers. Follow the instructions provided for your registration category.",
  },
  {
    title: "Stall Space Allocation",
    content:
      "Exhibition space and stall allocation will be coordinated by the Secretariat according to confirmed sponsorship arrangements and venue availability.",
  },
  {
    title: "Conference Venue and Accommodation",
    content:
      "ONCO 2027 is scheduled at Pearl Continental Hotel, Lahore. Please contact the Secretariat for accommodation information and any room-allocation arrangements.",
  },
  {
    title: "Exhibition Stall Representatives",
    content:
      "Sponsors should confirm the names and number of representatives assigned to their exhibition space with the Secretariat and comply with the venue’s access requirements.",
  },
  {
    title: "A Collaborative Congress",
    content:
      "PSCO welcomes constructive coordination with industry partners to support a professional, well-organized and academically focused congress. Please nominate a focal person to coordinate arrangements with the ONCO 2027 team.",
  },
];

export default function Onco2027Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2027" />
      <main className="site-main directory-main onco-page onco-2027-page">
        <div className="main-inner">
          <div className="directory-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2027</span>
            </nav>

            <section className="onco-2027-overview" aria-labelledby="onco-2027-title">
              <div className="onco-2027-copy">
                <span className="onco-kicker">Pakistan Society of Clinical Oncology presents</span>
                <h1 id="onco-2027-title">ONCO 2027</h1>
                <p className="onco-2027-edition">28th Annual Cancer Congress</p>
                <p className="onco-2027-theme">Evidence Based Precision in Oncology</p>
                <div className="onco-2027-facts">
                  <div>
                    <span>Congress dates</span>
                    <strong>29–31 January 2027</strong>
                  </div>
                  <div>
                    <span>Venue</span>
                    <strong>Pearl Continental Hotel, Lahore</strong>
                  </div>
                  <div>
                    <span>Abstract submission deadline</span>
                    <strong>15 November 2026</strong>
                  </div>
                </div>
                <div className="onco-2027-actions">
                  <a
                    className="button"
                    href="https://conference.psco.com.pk/login"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Submit an abstract <span aria-hidden="true">↗</span>
                  </a>
                  <a className="button" href="mailto:onco@psco.com.pk?subject=ONCO%202027">
                    Contact the Secretariat
                  </a>
                </div>
              </div>
              <figure className="onco-2027-poster">
                <Image
                  src="/images/noticeboard/finalcall.png"
                  alt="ONCO 2027 final call for abstracts. Congress dates: January 29–31, 2027, at Pearl Continental Hotel, Lahore. Abstract submission deadline: November 15, 2026."
                  width={768}
                  height={768}
                  priority
                  sizes="(max-width: 760px) 100vw, 42vw"
                />
                <figcaption>Final call for abstracts</figcaption>
              </figure>
            </section>

            <section className="onco-2027-sop" aria-labelledby="onco-2027-sop-title">
              <div className="onco-2027-sop-heading">
                <span className="onco-kicker">For industry partners</span>
                <h2 id="onco-2027-sop-title">Standard Operating Procedures</h2>
                <p>
                  Industry participation · ONCO 2027 · Pearl Continental Hotel, Lahore
                </p>
              </div>
              <div className="onco-accordion-list">
                {procedures.map((procedure, index) => (
                  <details className="onco-accordion" key={procedure.title}>
                    <summary>
                      <span className="onco-accordion-number">{String(index + 1).padStart(2, "0")}</span>
                      <span>{procedure.title}</span>
                      <span className="onco-accordion-icon" aria-hidden="true" />
                    </summary>
                    <p>{procedure.content}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="onco-2027-contact" aria-label="ONCO 2027 contact information">
              <div>
                <span className="onco-kicker">Questions about the congress?</span>
                <h2>Get in touch with PSCO</h2>
                <p>Contact the Secretariat for current registration and industry participation details.</p>
              </div>
              <a className="button" href="mailto:onco@psco.com.pk">
                onco@psco.com.pk <span aria-hidden="true">↗</span>
              </a>
            </section>

            <section className="onco-related-event" aria-labelledby="symposium-link-title">
              <div>
                <span className="onco-kicker">Continue exploring PSCO events</span>
                <h2 id="symposium-link-title">Shaukat Khanum Cancer Symposium</h2>
              </div>
              <Link
                className="button button-primary onco-related-event-button"
                href="/shaukat-khanum-symposium"
              >
                Visit symposium page <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
