import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { doctors, getDoctor } from "@/data/doctorDirectory";

type DoctorPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return doctors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DoctorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);

  return doctor
    ? {
        title: `${doctor.name} | PSCO Doctors`,
        description: `${doctor.name} — ${doctor.specialty}. View membership, qualifications, and practice addresses in the PSCO doctors directory.`,
      }
    : { title: "Doctor profile | PSCO" };
}

export default async function DoctorProfilePage({ params }: DoctorPageProps) {
  const { slug } = await params;
  const doctor = getDoctor(slug);

  if (!doctor) notFound();

  const profileDetails: [string, string][] = [
    ["Membership Number", doctor.id],
    ["Designation", doctor.designation],
    ["Specialty", doctor.specialty],
    ["Qualification", doctor.qualification],
    ["Address (Hospital)", doctor.hospital],
    ["Address (Clinic)", doctor.clinic],
  ];

  return (
    <>
      <SiteHeader activeLabel="Doctors" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page doctor-profile-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/membership">Membership</Link>
              <span aria-hidden="true">/</span>
              <Link href="/doctors">Doctors</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{doctor.name}</span>
            </nav>

            <article className="doctor-profile-card">
              <header className="doctor-profile-heading">
                <div className="doctor-profile-portrait" aria-hidden="true">
                  <span className="doctor-profile-head" />
                  <span className="doctor-profile-body" />
                </div>
                <div>
                  <span className="directory-kicker">PSCO / Doctor profile</span>
                  <h1>{doctor.name}</h1>
                  <p>{doctor.specialty}</p>
                </div>
              </header>

              <dl className="doctor-profile-details">
                {profileDetails.map(([label, value]) => (
                  <div className="doctor-profile-detail" key={label}>
                    <dt>{label}</dt>
                    <dd>{value || "–"}</dd>
                  </div>
                ))}
              </dl>

              <footer className="doctor-profile-footer">
                <Link className="button doctor-profile-back" href="/doctors">
                  <span aria-hidden="true">←</span> Back to all doctors
                </Link>
                <span>Pakistan Society of Clinical Oncology</span>
              </footer>
            </article>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
