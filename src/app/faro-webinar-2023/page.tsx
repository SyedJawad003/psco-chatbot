import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "25th FARO Webinar: Winning the Fight Against Cancer | PSCO",
  description:
    "Event archive for the 25th FARO Webinar on radiotherapy in comprehensive cancer control strategies, held online on August 31, 2023.",
};

const speakers = [
  {
    name: "Cherian Varghese",
    role: "Coordinator, Noncommunicable Diseases and Determinants, WHO South-East Asia Regional Office",
    topic: "Strategies for Successful Cancer Control Programmes",
  },
  {
    name: "Soehartati Gondhowiardjo",
    role: "Indonesian Radiation Oncology Society",
    topic: "Integrating Radiation Therapy in a Comprehensive Cancer Control Program",
  },
];

export default function FaroWebinar2023Page() {
  return (
    <>
      <SiteHeader activeLabel="25th FARO Webinar: Winning the Fight Against Cancer" />
      <main className="site-main directory-main faro-webinar-main">
        <div className="main-inner">
          <div className="directory-page faro-webinar-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Past Events</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">25th FARO Webinar</span>
            </nav>

            <header className="directory-hero faro-webinar-hero">
              <span className="directory-kicker">
                Federation of Asian Organizations for Radiation Oncology
              </span>
              <h1>The 25th FARO Webinar</h1>
              <p>
                Winning the Fight Against Cancer: exploring how radiotherapy
                strengthens comprehensive cancer control strategies.
              </p>
              <div className="directory-hero-foot">
                <span>August 31, 2023 · Online webinar</span>
                <span className="directory-hero-mark" aria-hidden="true">FARO / 25</span>
              </div>
            </header>

            <figure className="faro-webinar-poster">
              <Image
                src="/images/faro-webinar-2023.png"
                alt="Poster for the 25th FARO Webinar: Winning the Fight Against Cancer, featuring the August 31, 2023 program, speakers and panelists"
                width={768}
                height={1086}
                priority
                sizes="(max-width: 700px) 100vw, 560px"
              />
              <figcaption>
                The 25th FARO Webinar · August 31, 2023
              </figcaption>
            </figure>

            <div className="faro-webinar-grid">
              <article className="faro-webinar-card faro-webinar-overview">
                <span className="directory-kicker">About the event</span>
                <h2>Radiotherapy in comprehensive cancer control</h2>
                <p>
                  The 25th FARO Webinar brought together radiation oncology
                  leaders and cancer-control experts to discuss practical
                  strategies for improving cancer outcomes across the region.
                  The program explored the role of radiotherapy in national
                  cancer-control planning and the value of collaboration
                  between health systems and oncology professionals.
                </p>
                <p>
                  Hosted online by IROS and IRORA as part of the FARO Webinar
                  Series, the session welcomed an international audience for
                  an afternoon of expert talks and discussion.
                </p>
              </article>

              <aside className="faro-webinar-card faro-webinar-facts" aria-label="Event details">
                <span className="directory-kicker">Event details</span>
                <dl>
                  <div>
                    <dt>Date</dt>
                    <dd>Thursday, August 31, 2023</dd>
                  </div>
                  <div>
                    <dt>Time</dt>
                    <dd>15:00 Jakarta time (GMT+7)</dd>
                  </div>
                  <div>
                    <dt>Format</dt>
                    <dd>Online webinar</dd>
                  </div>
                  <div>
                    <dt>Organizers</dt>
                    <dd>IROS and IRORA</dd>
                  </div>
                  <div>
                    <dt>Registration</dt>
                    <dd>No registration fee</dd>
                  </div>
                </dl>
              </aside>
            </div>

            <section className="faro-webinar-card faro-webinar-program" aria-labelledby="faro-program-title">
              <span className="directory-kicker">Featured presentations</span>
              <h2 id="faro-program-title">Expert perspectives on cancer control</h2>
              <div className="faro-webinar-speakers">
                {speakers.map((speaker) => (
                  <article className="faro-webinar-speaker" key={speaker.name}>
                    <h3>{speaker.topic}</h3>
                    <p className="faro-webinar-speaker-name">{speaker.name}</p>
                    <p>{speaker.role}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="faro-webinar-card faro-webinar-participants" aria-labelledby="faro-participants-title">
              <span className="directory-kicker">International faculty</span>
              <h2 id="faro-participants-title">Welcome remarks, panelists and moderator</h2>
              <p>
                The webinar opened with welcome remarks from Imjai
                Chitapanarux, President-Elect of the Federation of Asian
                Organizations for Radiation Oncology, and G. Ben Prajogi,
                President of the Indonesian Radiation Oncology Society.
              </p>
              <p>
                The panel featured Tomoaki Tamaki, Sonali Johnson, and Jean
                Mossman, with Mayang Permata serving as moderator. Their
                perspectives connected clinical practice, cancer advocacy,
                and regional cooperation in cancer control.
              </p>
            </section>

            <section className="faro-webinar-takeaway" aria-label="Event takeaway">
              <span className="directory-kicker">The lasting message</span>
              <p>
                Strong cancer-control programs depend on making effective
                treatments, including radiotherapy, part of coordinated and
                accessible cancer care.
              </p>
            </section>

            <section className="faro-webinar-related-card" aria-label="More FARO webinar archives">
              <div>
                <span className="directory-kicker">Another webinar from the archive</span>
                <h2>Re-irradiation of Medulloblastoma</h2>
                <p>
                  Read about the July 2023 FARO Webinar featuring pediatric
                  radiation oncology experts and a regional clinical panel.
                </p>
              </div>
              <Link className="button button-primary" href="/faro-medulloblastoma-2023">
                View this FARO Webinar <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
