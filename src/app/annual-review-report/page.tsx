import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Annual Review Report | PSCO",
  description:
    "Read PSCO's annual review of member feedback, key themes, and next steps.",
};

const feedbackAreas = [
  "Membership services and the value provided by PSCO",
  "Scientific meetings, conferences, and training programs",
  "Research support, publications, and collaborative opportunities",
  "Digital platforms, website usability, and communication channels",
  "Suggestions for future initiatives and areas of focus",
];

const themes = [
  "Members appreciated the quality of educational events but suggested more frequent regional workshops.",
  "Calls for greater involvement of early-career oncologists in PSCO activities.",
  "Requests for improvements in website resources and online access to journals and guidelines.",
  "Positive response to the society’s efforts in facilitating collaborative research.",
  "Suggestions to introduce mentorship programs and international fellowships.",
];

const purposes = [
  "Understand the strengths and areas for improvement within PSCO.",
  "Ensure the society continues to meet the professional needs of its members.",
  "Identify priorities for future programs and initiatives.",
  "Foster transparency and encourage continued member engagement.",
];

export default function AnnualReviewReportPage() {
  return (
    <>
      <SiteHeader activeLabel="Annual Review Report" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page member-resource-page annual-review-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/membership">Membership</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Annual Review Report</span>
            </nav>

            <header className="directory-hero member-resource-hero review-hero">
              <span className="directory-kicker">PSCO / Member voice</span>
              <h1>Annual Review Report</h1>
              <p>Annual Review Report Of Members Feedback</p>
              <div className="directory-hero-foot">
                <span>Listening · Learning · Moving forward</span>
                <span className="directory-hero-mark" aria-hidden="true">REVIEW</span>
              </div>
            </header>

            <section className="review-intro">
              <span className="directory-kicker">A society shaped together</span>
              <p>
                The Pakistan Society of Clinical Oncology (PSCO) places great
                importance on the views and experiences of its members. This
                Annual Review Report of Members’ Feedback presents a summary
                of the valuable input shared by our members over the past year.
              </p>
              <h2>The feedback collected covers key areas including:</h2>
              <ul className="review-area-list">
                {feedbackAreas.map((area, index) => (
                  <li key={area}>
                    <span className="review-area-number" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="review-themes">
              <div className="member-section-heading">
                <span className="directory-kicker">What members told us</span>
                <h2>Key themes from feedback</h2>
              </div>
              <div className="review-theme-grid">
                {themes.map((theme, index) => (
                  <article className="review-theme-card" key={theme}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{theme}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="review-purpose">
              <div>
                <span className="directory-kicker">Why this review matters</span>
                <h2>Purpose of this report</h2>
              </div>
              <ul>
                {purposes.map((purpose) => <li key={purpose}>{purpose}</li>)}
              </ul>
            </section>

            <section className="review-next-steps">
              <div>
                <span className="directory-kicker">From feedback to action</span>
                <h2>Next steps</h2>
                <p>Based on this feedback:</p>
              </div>
              <ul>
                <li>The PSCO Secretariat and Executive Council will prioritize action areas.</li>
                <li>Specific plans will be developed to enhance member services and engagement.</li>
                <li>Updates on actions taken will be shared in upcoming newsletters and at PSCO events.</li>
              </ul>
              <p className="review-caveat">
                Please note: The final decisions regarding action points and
                future directions will remain with the PSCO Secretariat, in
                consultation with the Executive Council.
              </p>
            </section>

            <section className="member-join-strip">
              <div>
                <span className="directory-kicker">Be part of the conversation</span>
                <h2>Your perspective helps shape the future of PSCO.</h2>
              </div>
              <Link className="button member-join-button" href="/become-a-member">
                Become a member <span aria-hidden="true">↗</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
