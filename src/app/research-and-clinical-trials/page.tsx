import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Research and Clinical Trials | PSCO",
  description:
    "Learn how PSCO supports cancer research and clinical trials relevant to Pakistan.",
};

export default function ResearchAndClinicalTrialsPage() {
  return (
    <>
      <SiteHeader activeLabel="Research and Clinical Trials" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page rd-detail-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/research-development">R &amp; D Wing</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Research and Clinical Trials</span>
            </nav>
            <header className="directory-hero rd-detail-hero">
              <span className="directory-kicker">Evidence · innovation · patient care</span>
              <h1>Research and Clinical Trials</h1>
              <p>
                Advancing research shaped by Pakistan’s healthcare needs and
                the people it serves.
              </p>
              <div className="directory-hero-foot">
                <span>PSCO / RESEARCH</span>
                <Link href="/media-cell">Explore Media Cell <span aria-hidden="true">↗</span></Link>
              </div>
            </header>

            <section className="rd-detail-content" aria-labelledby="research-trials-title">
              <span className="directory-kicker">Research and Clinical Trials</span>
              <h2 id="research-trials-title">Research and Clinical Trials</h2>
              <p>
                The Pakistan Society of Clinical Oncology (PSCO) actively
                promotes cancer research to meet the unique healthcare needs of
                Pakistan. With a growing cancer burden in the country, PSCO
                supports clinical trials that generate region-specific data and
                guide evidence-based treatment protocols. These efforts not
                only improve patient outcomes but also ensure that therapies
                remain affordable, accessible, and relevant to local realities.
              </p>
              <p>
                Through strong collaborations with hospitals, universities,
                and international oncology bodies, PSCO encourages innovative
                studies and breakthrough discoveries. Clinical trials
                supported by PSCO open opportunities for patients to access
                advanced treatment options while building scientific knowledge
                for the future. By upholding the highest ethical standards and
                promoting transparency, PSCO is shaping a stronger foundation
                for cancer care and empowering the next generation of oncology
                leaders.
              </p>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
