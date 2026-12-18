import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "FARO Webinar: Re-irradiation of Medulloblastoma | PSCO",
  description:
    "An archive of the July 31, 2023 FARO Webinar on re-irradiation of medulloblastoma, featuring pediatric radiation oncology experts from across Asia.",
};

export default function FaroMedulloblastomaWebinarPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-main directory-main faro-webinar-main">
        <div className="main-inner">
          <div className="directory-page faro-webinar-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Past Events</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Re-irradiation of Medulloblastoma</span>
            </nav>

            <figure className="faro-webinar-poster faro-webinar-poster-featured">
              <Image
                src="/images/faro-medulloblastoma-2023.png"
                alt="FARO Webinar poster for Re-irradiation of Medulloblastoma, featuring the July 31, 2023 program, speaker, moderator, and panelists"
                width={768}
                height={1086}
                priority
                sizes="(max-width: 700px) 100vw, 560px"
              />
            </figure>

            <section className="faro-medulloblastoma-related-card glass" aria-label="More FARO webinar archives">
              <div className="faro-medulloblastoma-related-copy">
                <span className="directory-kicker">More from the FARO Webinar Series</span>
                <h2>Winning the Fight Against Cancer</h2>
                <p>
                  Explore the 25th FARO Webinar on radiotherapy in
                  comprehensive cancer control strategies.
                </p>
              </div>
              <Link className="button button-primary faro-medulloblastoma-related-button" href="/faro-webinar-2023">
                View the 25th FARO Webinar <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
