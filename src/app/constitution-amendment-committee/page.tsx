import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Constitution Amendment Committee | PSCO",
  description:
    "Learn about the PSCO Constitution Amendment Committee and its role in strengthening the society’s governance.",
};

export default function ConstitutionAmendmentCommitteePage() {
  return (
    <>
      <SiteHeader activeLabel="PSCO Election" />
      <main className="site-main directory-main constitution-amendment-main">
        <div className="main-inner">
          <div className="directory-page constitution-amendment-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/psco-election">PSCO Election</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Constitution Amendment Committee</span>
            </nav>

            <header className="constitution-amendment-hero">
              <span className="constitution-amendment-eyebrow">
                PSCO governance
              </span>
              <h1>Constitution Amendment Committee</h1>
              <p>Supporting transparent, inclusive and responsive governance.</p>
              <span className="constitution-amendment-watermark" aria-hidden="true">
                PSCO
              </span>
            </header>

            <article className="constitution-amendment-content">
              <span className="constitution-amendment-eyebrow">
                Governance and accountability
              </span>
              <h2>Constitution Amendment Committee</h2>
              <p>
                The Constitution Amendment Committee of PSCO is responsible for
                reviewing and updating the society’s governing framework to
                meet evolving professional and healthcare needs. This committee
                ensures that the constitution remains transparent, inclusive,
                and aligned with international standards of medical
                associations. By refining policies and procedures, it
                safeguards accountability while empowering members to
                contribute effectively to the society’s vision.
              </p>
              <p>
                Working closely with senior oncologists, legal advisors, and
                executive members, the committee evaluates proposals for
                amendments that strengthen governance and promote fair
                representation. Its efforts are focused on creating a
                sustainable structure that encourages participation, supports
                innovation, and adapts to the changing landscape of oncology
                care in Pakistan. Through its work, the Constitution Amendment
                Committee secures PSCO’s long-term integrity and growth.
              </p>
            </article>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
