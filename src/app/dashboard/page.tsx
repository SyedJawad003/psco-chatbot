import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Member Dashboard | PSCO",
  description:
    "Information about accessing the Pakistan Society of Clinical Oncology member dashboard.",
};

export default function DashboardPage() {
  return (
    <>
      <SiteHeader activeLabel="Dashboard" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page dashboard-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Dashboard</span>
            </nav>

            <header className="directory-hero dashboard-hero">
              <span className="directory-kicker">PSCO / Member services</span>
              <h1>Member Dashboard</h1>
              <p>
                A dedicated space for PSCO members to stay connected with
                society services and updates.
              </p>
              <div className="directory-hero-foot">
                <span>Member access · PSCO</span>
                <span className="directory-hero-mark" aria-hidden="true">MEMBERS</span>
              </div>
            </header>

            <section className="dashboard-access-card" aria-labelledby="dashboard-access-title">
              <div className="dashboard-access-icon" aria-hidden="true">
                <span />
              </div>
              <span className="directory-kicker">Member access</span>
              <h2 id="dashboard-access-title">Dashboard sign-in is not available here yet.</h2>
              <p>
                The PSCO dashboard requires a secure member sign-in service.
                That service is not connected to this website, so this page
                does not collect passwords or attempt to sign you in.
              </p>
              <p>
                For help with member access, contact PSCO and the team can
                guide you to the appropriate service.
              </p>
              <div className="dashboard-access-actions">
                <Link className="button button-primary" href="/contact">
                  Contact PSCO <span aria-hidden="true">↗</span>
                </Link>
                <Link className="dashboard-secondary-link" href="/#membership">
                  Membership information
                </Link>
              </div>
            </section>

            <aside className="dashboard-help-note">
              <span className="directory-kicker">Already a member?</span>
              <p>
                Email <a href="mailto:info@psco.com.pk">info@psco.com.pk</a> for
                guidance with dashboard access.
              </p>
            </aside>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
