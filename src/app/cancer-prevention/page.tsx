import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Cancer Prevention | PSCO",
  description:
    "Learn about the PSCO Cancer Prevention and Cancer Awareness Campaign and its public education priorities.",
};

const campaignPriorities = [
  "Patient awareness, advocacy & survivorship",
  "Screening for Cancer of the cervix, colorectal cancer, Breast cancer",
  "Prevention of tobacco-related malignancies",
  "Prevention through dietary factors, obesity, alcohol consumption & exercise",
  "To promote available Screening Programs and to make them accessible and cheaper to everyone.",
  "To publish about the Cancer vaccinations for the community and make vaccine availability at subsidized cost.",
];

export default function CancerPreventionPage() {
  return (
    <>
      <SiteHeader activeLabel="Cancer Prevention" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page prevention-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/research-development">R &amp; D Wing</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Cancer Prevention</span>
            </nav>

            <header className="directory-hero prevention-hero">
              <span className="directory-kicker">Knowledge is part of prevention</span>
              <h1>Cancer Prevention</h1>
              <p>
                Public awareness, earlier screening and practical information
                can help communities understand cancer risks and prevention.
              </p>
              <div className="directory-hero-foot">
                <span>Awareness · screening · prevention</span>
                <span className="directory-hero-mark" aria-hidden="true">PSCO / AWARENESS</span>
              </div>
            </header>

            <section className="prevention-campaign" aria-labelledby="prevention-campaign-title">
              <div className="prevention-campaign-heading">
                <span className="directory-kicker">PSCO campaign</span>
                <h2 id="prevention-campaign-title">
                  PSCO - Cancer Prevention &amp; Cancer Awareness Campaign
                </h2>
              </div>
              <div className="prevention-campaign-copy">
                <p>
                  The alarming increase in the number of cancer patients in
                  Pakistan, PSCO launched the Cancer Prevention Campaign in the
                  country and increase the opportunities for the public to get
                  information on cancer causing agents: Dietary, Viral and
                  other environmental factors awareness that contributing in
                  Cancer development.
                </p>
                <ul className="prevention-priority-list">
                  {campaignPriorities.map((priority, index) => (
                    <li key={priority}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {priority}
                    </li>
                  ))}
                </ul>
                <p>
                  PSCO has the programs to offer the cancer vaccinations for
                  the community to prevent cancer development.
                </p>
                <p>
                  Need to pool the available basic Cancer registry from public
                  and private institutions. Need to know the cancer burden in
                  the country and to allocate the resources for prevention,
                  management and follow-up. Should highlight the frequency and
                  trend of Cancer in different age, and gender, etc on PSCO
                  website for the reference.
                </p>
                <Link className="button button-primary prevention-cta" href="/cancer-vaccination">
                  Explore Cancer Vaccination <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </section>

            <section className="prevention-next" aria-label="More from PSCO">
              <div>
                <span className="directory-kicker">More from PSCO</span>
                <h2>Prevention starts with informed choices.</h2>
              </div>
              <Link href="/psco-education">Explore PSCO Education <span aria-hidden="true">↗</span></Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
