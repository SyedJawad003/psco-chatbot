import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "2020 KALC International Conference Virtual | PSCO",
  description:
    "Event archive for the 2020 Korean Association for Lung Cancer International Conference Virtual, held online November 19–20, 2020.",
};

export default function Kalc2020VirtualPage() {
  return (
    <>
      <SiteHeader activeLabel="2020 KALC International Conference Virtual" />
      <main className="site-main directory-main faro-webinar-main">
        <div className="main-inner">
          <div className="directory-page faro-webinar-page kalc-2020-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Past Events</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">2020 KALC Conference Virtual</span>
            </nav>

            <header className="directory-hero faro-webinar-hero">
              <span className="directory-kicker">
                Korean Association for Lung Cancer
              </span>
              <h1>2020 KALC International Conference Virtual</h1>
              <p>
                An international scientific meeting bringing the lung cancer
                community together online to share knowledge and connect
                across borders.
              </p>
              <div className="directory-hero-foot">
                <span>November 19–20, 2020 · Virtual conference</span>
                <span className="directory-hero-mark" aria-hidden="true">KALC / 2020</span>
              </div>
            </header>

            <section className="kalc-2020-showcase" aria-label="Conference poster and overview">
              <figure className="faro-webinar-poster kalc-2020-poster">
                <Image
                  src="/images/kalc-2020-virtual-conference.png"
                  alt="2020 KALC International Conference Virtual notice and overview, dated November 19–20, 2020, with conference leadership"
                  width={648}
                  height={1231}
                  priority
                  sizes="(max-width: 700px) 100vw, 460px"
                />
                <figcaption>
                  2020 KALC International Conference Virtual · November 19–20
                </figcaption>
              </figure>

              <div className="faro-webinar-card kalc-2020-overview">
                <span className="directory-kicker">About the conference</span>
                <h2>Continuing scientific exchange in a virtual format</h2>
                <p>
                  The 2020 Korean Association for Lung Cancer International
                  Conference was moved online during the COVID-19 outbreak.
                  The virtual meeting offered colleagues at home and abroad
                  an opportunity to continue sharing scientific knowledge
                  while gathering safely.
                </p>
                <p>
                  Hosted by the Korean Association for Lung Cancer (KALC), the
                  English-language e-conference brought an international
                  community together for two days of learning and connection.
                </p>

                <dl className="kalc-2020-facts">
                  <div>
                    <dt>Dates</dt>
                    <dd>November 19–20, 2020</dd>
                  </div>
                  <div>
                    <dt>Format</dt>
                    <dd>Virtual e-conference</dd>
                  </div>
                  <div>
                    <dt>Official language</dt>
                    <dd>English</dd>
                  </div>
                  <div>
                    <dt>Host</dt>
                    <dd>Korean Association for Lung Cancer</dd>
                  </div>
                </dl>
              </div>
            </section>

            <section className="faro-webinar-card kalc-2020-leadership" aria-labelledby="kalc-2020-leadership-title">
              <span className="directory-kicker">Conference leadership</span>
              <h2 id="kalc-2020-leadership-title">A welcome from KALC</h2>
              <p>
                The conference was led by Soon Hee Jung, President of the
                Korean Association for Lung Cancer, and Young Tae Kim,
                Chairman of KALC. Their message encouraged colleagues to
                continue sharing knowledge and supporting one another
                despite the challenges of the pandemic.
              </p>
              <div className="kalc-2020-leadership-grid">
                <article>
                  <span className="directory-kicker">President</span>
                  <h3>Soon Hee Jung</h3>
                  <p>Korean Association for Lung Cancer (KALC)</p>
                </article>
                <article>
                  <span className="directory-kicker">Chairman</span>
                  <h3>Young Tae Kim</h3>
                  <p>Korean Association for Lung Cancer (KALC)</p>
                </article>
              </div>
            </section>

            <section className="kalc-2020-takeaway" aria-label="Conference highlights">
              <span className="directory-kicker">The conference in brief</span>
              <p>
                Two days of virtual, international knowledge-sharing focused
                on keeping the lung cancer community connected during an
                unprecedented global health crisis.
              </p>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
