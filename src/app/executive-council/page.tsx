import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Executive Council | PSCO",
  description:
    "Meet the executive council and representatives of the Pakistan Society of Clinical Oncology.",
};

const councilMembers = [
  { role: "Patron in Chief", name: "Prof. S. Hassan Manzoor Zaidi" },
  { role: "Patron", name: "Prof. Abrar Ahmed Javed" },
  { role: "Board of Directors", name: "Dr. Muhammad Faheem · Dr. Asghar H Asghar" },
  { role: "President", name: "Dr. Azhar Rashid" },
  { role: "Senior Vice President", name: "Dr. Humera Mehmood" },
  { role: "Vice President", name: "Dr. Nasir Ali" },
  { role: "Gen. Secretary", name: "Dr. Rab Nawaz Maken" },
  { role: "Joint Secretary", name: "Dr. Abdul Mateen" },
  { role: "R & D Secretary", name: "Dr. Salman Arif" },
  { role: "Regional Councilor · Punjab", name: "Dr. Asif Masood" },
  { role: "Regional Councilor · Sindh", name: "Dr. Ameen Abbasi" },
  { role: "Regional Councilor · KPK", name: "Dr. Irfan Haider" },
  { role: "Regional Councilor · Balochistan", name: "Dr. Feroz Khan Achakzai" },
  { role: "Regional Councilor · Overseas", name: "Dr. Waqas Ishtiaq Ali" },
];

export default function ExecutiveCouncilPage() {
  return (
    <>
      <SiteHeader activeLabel="Executive Council" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>About</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Executive Council</span>
            </nav>
            <header className="directory-hero council-hero">
              <h1>Executive Council</h1>
            </header>
            <div className="council-groups">
              <div className="council-member-grid">
                {councilMembers.map((member, index) => (
                  <article className="council-member-card" key={member.role}>
                    <span className="council-member-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="council-member-rule" aria-hidden="true" />
                    <h3>{member.role}</h3>
                    <p>{member.name}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
