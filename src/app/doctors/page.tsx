import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { doctors, specialties } from "@/data/doctorDirectory";
import { DoctorDirectory } from "./DoctorDirectory";

export const metadata: Metadata = {
  title: "Doctors | PSCO",
  description:
    "Browse the PSCO cancer specialists directory and open a doctor's profile.",
};

export default function DoctorsPage() {
  return (
    <>
      <SiteHeader activeLabel="Doctors" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page member-resource-page doctors-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/membership">Membership</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Doctors</span>
            </nav>

            <header className="directory-hero member-resource-hero doctors-hero">
              <span className="directory-kicker">PSCO / Cancer specialists</span>
              <h1>Doctors</h1>
              <p>
                Find a specialist in the PSCO directory and open a profile for
                more information.
              </p>
              <div className="directory-hero-foot">
                <span>Clinical expertise · Connected care</span>
                <span className="directory-hero-mark" aria-hidden="true">DIRECTORY</span>
              </div>
            </header>

            <section className="doctors-directory-section" aria-labelledby="doctor-directory-title">
              <div className="doctors-directory-heading">
                <div>
                  <span className="directory-kicker">Cancer specialists</span>
                  <h2 id="doctor-directory-title">Meet our directory</h2>
                </div>
                <span className="doctors-count">{doctors.length} doctors</span>
              </div>
              <DoctorDirectory doctors={doctors} specialties={specialties} />
            </section>

            <section className="member-join-strip">
              <div>
                <span className="directory-kicker">Join the network</span>
                <h2>Are you an oncology professional?</h2>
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
