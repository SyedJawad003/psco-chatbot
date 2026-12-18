import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Past Election Commissioners | PSCO",
  description: "Meet the Election Commission for the PSCO Executive Council Election 2024.",
};

export default function PastElectionCommissionersPage() {
  return (
    <>
      <SiteHeader activeLabel="PSCO Election" />
      <main className="site-main directory-main past-election-commissioners-main">
        <div className="main-inner">
          <div className="directory-page past-election-commissioners-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/psco-election">PSCO Election</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Past Election Commissioners</span>
            </nav>

            <header className="past-election-commissioners-hero">
              <span className="past-election-commissioners-eyebrow">
                PSCO election archive
              </span>
              <h1>Past Election Commissioners</h1>
            </header>

            <section className="past-election-commissioners-content" aria-labelledby="past-election-commissioners-title">
              <div className="past-election-commissioners-heading">
                <span className="past-election-commissioners-eyebrow">
                  Executive Council Election 2024
                </span>
                <h2 id="past-election-commissioners-title">
                  Past Election Commissioners
                </h2>
              </div>
              <article className="past-election-commission-card">
                <div className="past-election-commission-card-label">
                  Election Commission
                </div>
                <h3>Executive Council Election 2024</h3>
                <p>
                  <strong>Chief Election Commissioner:</strong> Dr. Sohail Murad
                </p>
                <p>
                  <strong>Members:</strong> Brig. Dr. Shahid Rasul &amp; Dr. Siraj
                  Ahmed Abbasi
                </p>
              </article>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
