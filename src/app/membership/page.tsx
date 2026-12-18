import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Membership | PSCO",
  description:
    "Learn about full and associate membership, benefits, and eligibility at the Pakistan Society of Clinical Oncology.",
};

const benefits = [
  "Full representation of PSCO with a membership number and membership certificate.",
  "Discounted registration rates for the annual PSCO conference.",
  "The opportunity to apply for travel grants and sponsorships for professional and academic development.",
  "The right to contribute to the society and oncology community, including through PSCO task forces.",
  "Full members may vote in PSCO Executive Council elections.",
];

const requirements = [
  "Complete the membership form.",
  "Provide a complete, updated CV.",
  "Attach a copy of your primary qualification degree.",
  "Attach a copy of your current appointment letter.",
  "Provide two references from your respective field.",
  "Include a recent photograph.",
];

export default function MembershipPage() {
  return (
    <>
      <SiteHeader activeLabel="Membership" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page member-resource-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Membership</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Membership information</span>
            </nav>

            <header className="directory-hero member-resource-hero">
              <span className="directory-kicker">PSCO / Membership</span>
              <h1>Membership</h1>
              <p>
                Join a national community committed to advancing clinical
                oncology, education, research and collaboration in Pakistan.
              </p>
              <div className="directory-hero-foot">
                <span>Professional community · Shared progress</span>
                <span className="directory-hero-mark" aria-hidden="true">PSCO</span>
              </div>
            </header>

            <section className="member-intro-band">
              <div>
                <span className="directory-kicker">Membership types</span>
                <h2>Two ways to be part of PSCO</h2>
              </div>
              <p>There are two types of memberships: full and associate. Membership is open to qualified oncology specialists and professionals working alongside the cancer-care community.</p>
            </section>

            <section className="member-types-grid" aria-label="Membership types">
              <article className="member-type-card">
                <span className="member-card-number">01</span>
                <p className="directory-kicker">Clinical oncology</p>
                <h2>Full Members</h2>
                <p>“Full Members” shall be those who satisfy the following requirement:</p>
                <ol>
                  <li>Should be qualified Clinical Oncologists/Radiation Oncologist.</li>
                  <li>
                    Should hold the qualification of FCPS Radiotherapy, FRCR
                    Clinical Oncology, M.D Oncology, DMRT, MCPS Radiotherapy,
                    Diplomat American Board of Radiation Oncology or equivalent
                    degrees recognized by PMDC.
                  </li>
                  <li>Should be in active practice in any aspect of clinical oncology or radiation oncology.</li>
                  <li>Should have the credentials approved by the membership committee.</li>
                </ol>
              </article>

              <article className="member-type-card member-type-card-light">
                <span className="member-card-number">02</span>
                <p className="directory-kicker">Related disciplines</p>
                <h2>Associate Members</h2>
                <p>
                  “Associate Members” shall be individuals who are qualified in
                  other oncology-related disciplines, including Medical
                  Oncology, Hematology, Pediatric Oncology, Radiology, Nuclear
                  Medicine, and physicians from other disciplines having an
                  interest in Oncology like Gynecology, Medicine, Surgery, ENT,
                  Pediatrics, Urology, Psychiatry, Pathology, etc.
                </p>
                <p>
                  Other health care professionals associated with Clinical
                  Oncology, like Medical Physicists, Radiation Technologists
                  and nurses dealing with oncology and working in
                  Chemotherapy/Radiation therapy departments, are also included.
                </p>
              </article>
            </section>

            <section className="member-benefits-section">
              <div className="member-section-heading">
                <span className="directory-kicker">A stronger network</span>
                <h2>Membership benefits</h2>
              </div>
              <ul className="member-benefits-list">
                {benefits.map((benefit) => (
                  <li key={benefit}><span aria-hidden="true">+</span>{benefit}</li>
                ))}
              </ul>
            </section>

            <section className="member-eligibility-grid">
              <article className="member-requirements-card">
                <span className="directory-kicker">Before applying</span>
                <h2>General requirements</h2>
                <ul>
                  {requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
                </ul>
                <Link className="button button-primary" href="/become-a-member">
                  Application guide <span aria-hidden="true">→</span>
                </Link>
              </article>

              <aside className="member-committee-card">
                <span className="member-committee-icon" aria-hidden="true">PSCO</span>
                <span className="directory-kicker">Membership committee</span>
                <h2>Current committee</h2>
                <p>Dr. Mohammad Faheem</p>
                <span className="member-card-rule" />
                <h3>Membership fee</h3>
                <p>Currently there is no membership fee. It may be reviewed in future.</p>
              </aside>
            </section>

            <section className="member-disqualification">
              <div className="member-section-heading">
                <span className="directory-kicker">Governance and accountability</span>
                <h2>Disqualification of members</h2>
              </div>
              <div className="member-disqualification-grid">
                <article className="member-disqualification-group">
                  <h3>Membership shall be terminated upon:</h3>
                  <ul>
                    <li>The resignation of the member.</li>
                    <li>
                      The occurrence of any event which renders such a member
                      ineligible for membership.
                    </li>
                  </ul>
                </article>
                <article className="member-disqualification-group">
                  <h3>Grounds for disciplinary action</h3>
                  <p>
                    By three-fourth (3/4) vote of the Executive Council and
                    voting at a regular PSCO council meeting, a member may be
                    expelled from PSCO and membership terminated, or a member
                    may be suspended or censured for any of the following:
                  </p>
                  <ul>
                    <li>Violation of the by-laws of PSCO.</li>
                    <li>
                      Failure in the material and serious degree to observe
                      the rules of conduct of PSCO, or engaging in conduct
                      materially and seriously prejudicial to the interests
                      of PSCO.
                    </li>
                    <li>
                      Following the determination that a member shall be
                      expelled, suspended, or censured under paragraph (b),
                      Article IV.
                    </li>
                  </ul>
                </article>
              </div>
              <p className="member-disqualification-note">
                The President shall issue the notice of disqualification. Any
                disciplinary activity finally taken by PSCO against a member
                shall be promptly reported to all other members.
              </p>
            </section>

            <section className="member-join-strip">
              <div>
                <span className="directory-kicker">Take the next step</span>
                <h2>Bring your expertise into the PSCO community.</h2>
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
