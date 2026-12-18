import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "PSCO Election | PSCO",
  description:
    "Learn about the PSCO election and explore election resources, results and committees.",
};

const electionLinks: { label: string; href: string; external?: boolean }[] = [
  { label: "Constitution", href: "/documents/PSCO-Constitution.pdf", external: true },
  { label: "Election Commissioner", href: "/election-commissioner" },
  {
    label: "Constitution Amendment Committee",
    href: "/constitution-amendment-committee",
  },
  { label: "Next Elections Date", href: "/next-elections-date" },
  { label: "Past Election Results", href: "/past-election-results" },
  { label: "Past Election Commissioners", href: "/past-election-commissioners" },
  { label: "Past Elections Contestants", href: "/past-elections-contestants" },
];

export default function PscoElectionPage() {
  return (
    <>
      <SiteHeader activeLabel="PSCO Election" />
      <main className="site-main directory-main psco-election-main">
        <div className="main-inner">
          <div className="directory-page psco-election-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">PSCO Election</span>
            </nav>

            <header className="psco-election-hero">
              <span className="psco-election-eyebrow">Pakistan Society of Clinical Oncology</span>
              <h1>PSCO Election</h1>
              <p>Representation. Participation. Leadership.</p>
              <span className="psco-election-watermark" aria-hidden="true">PSCO</span>
            </header>

            <section className="psco-election-content" aria-labelledby="psco-election-title">
              <span className="psco-election-eyebrow">A voice for our community</span>
              <h2 id="psco-election-title">PSCO Election</h2>
              <p>
                The PSCO Election ensures transparent representation of oncology
                professionals across Pakistan. Members actively participate in
                choosing their council to strengthen the society’s mission.
                Democratic values guide the process, fostering unity and
                leadership within the oncology community.
              </p>

              <nav className="psco-election-links" aria-label="Election resources">
                {electionLinks.map((item) => (
                  <Link
                    className="psco-election-link"
                    href={item.href}
                    key={item.label}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                  >
                    <span>{item.label}</span>
                    <span className="psco-election-link-icon" aria-hidden="true">↗</span>
                  </Link>
                ))}
              </nav>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
