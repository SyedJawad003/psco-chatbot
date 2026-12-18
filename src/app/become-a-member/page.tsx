import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { MembershipApplicationForm } from "@/components/MembershipApplicationForm";

export const metadata: Metadata = {
  title: "Become a Member | PSCO",
  description:
    "Complete the PSCO membership application form and prepare the required supporting documents.",
};

export default function BecomeAMemberPage() {
  return (
    <>
      <SiteHeader activeLabel="Become A Member" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page member-resource-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/membership">Membership</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Become a Member</span>
            </nav>

            <header className="directory-hero member-resource-hero application-hero">
              <span className="directory-kicker">PSCO / Join the society</span>
              <h1>Become a Member</h1>
              <p>
                Complete the PSCO membership form to apply to join Pakistan’s
                clinical oncology community.
              </p>
              <div className="directory-hero-foot">
                <span>Membership application · Member details and documents</span>
                <span className="directory-hero-mark" aria-hidden="true">JOIN PSCO</span>
              </div>
            </header>

            <MembershipApplicationForm />
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
