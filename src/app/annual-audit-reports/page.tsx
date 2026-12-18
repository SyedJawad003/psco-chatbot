import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Annual Audit Reports | PSCO",
  description:
    "Learn about PSCO’s annual audit committee and its role in transparent, accountable financial management.",
};

const auditPrinciples = [
  {
    number: "01",
    title: "Transparency",
    description: "Clear financial records and open reporting practices.",
  },
  {
    number: "02",
    title: "Accountability",
    description: "Thoughtful review of the society’s financial stewardship.",
  },
  {
    number: "03",
    title: "Good practice",
    description: "Monitoring compliance and encouraging sound controls.",
  },
];

const committeeMembers = [
  "Dr. Ahsan Mahmood",
  "Dr. Muhammad Ali Memon",
  "Dr. Rab Nawaz Maken",
];

export default function AnnualAuditReportsPage() {
  return (
    <>
      <SiteHeader activeLabel="Annual Audit Reports" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page audit-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>About</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Annual Audit Reports</span>
            </nav>
            <header className="directory-hero audit-hero">
              <span className="directory-kicker">Trust through good governance</span>
              <h1>Annual Audit Reports</h1>
              <p>
                Strong financial stewardship supports the work of our oncology
                community. PSCO’s Annual Audit Committee helps uphold that
                responsibility with transparency and care.
              </p>
              <div className="audit-hero-stamp">
                <span>PSCO</span>
                <span>Responsible governance</span>
              </div>
            </header>
            <section className="audit-overview" aria-labelledby="audit-overview-title">
              <div className="audit-section-heading">
                <span className="directory-kicker">Stewardship &amp; oversight</span>
                <h2 id="audit-overview-title">Accountability you can rely on.</h2>
                <p>
                  The Annual Audit Committee of PSCO is responsible for ensuring
                  transparency, accountability, and sound financial management
                  within the society. The committee reviews financial records,
                  monitors compliance, and upholds best practices to maintain
                  the integrity and trust of PSCO’s operations.
                </p>
              </div>
              <div className="audit-principles">
                {auditPrinciples.map((principle) => (
                  <article className="audit-principle-card" key={principle.number}>
                    <span>{principle.number}</span>
                    <h3>{principle.title}</h3>
                    <p>{principle.description}</p>
                  </article>
                ))}
              </div>
            </section>
            <section className="audit-committee" aria-labelledby="audit-committee-title">
              <div className="audit-committee-copy">
                <span className="directory-kicker">Committee</span>
                <h2 id="audit-committee-title">Annual Audit Committee</h2>
                <p>
                  Independent attention, careful review and shared responsibility
                  help safeguard the trust placed in PSCO.
                </p>
              </div>
              <div className="audit-member-list">
                {committeeMembers.map((member, index) => (
                  <article className="audit-member" key={member}>
                    <span className="audit-member-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="audit-member-initials" aria-hidden="true">
                      {member.split(" ").slice(1, 3).map((part) => part[0]).join("")}
                    </span>
                    <h3>{member}</h3>
                    <span className="audit-member-arrow" aria-hidden="true">↗</span>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
