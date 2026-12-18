import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2023 Committees | PSCO",
  description:
    "Meet the patrons, faculty and committees supporting the 24th Annual Cancer Congress.",
};

const committees = [
  {
    title: "Patron in Chief PSCO",
    members: [{ name: "Prof. Abrar Ahmed Javed" }],
  },
  {
    title: "President PSCO",
    members: [{ name: "Dr. Mohammad Faheem" }],
  },
  {
    title: "Finance Committee",
    members: [
      { name: "Dr. Rab Nawaz Maken" },
      { name: "Mr. Rafey" },
      { name: "Mr. Khalid" },
    ],
  },
  {
    title: "Reception / Welcome Committee",
    members: [
      { name: "Dr. Rafia" },
      { name: "Dr. Ayesha Anees" },
      { name: "Dr. Anam" },
      { name: "Dr. Ayesha Ahmad" },
      { name: "Dr. Imran Abdullah" },
      { name: "Dr. Rehan Abdullah" },
      { name: "Dr. Numair" },
    ],
  },
  {
    title: "Faculty",
    featured: true,
    members: [
      { name: "Dr. Fawad", detail: "SKMCH Peshawar" },
      { name: "Dr. Usman", detail: "CMH Lahore" },
      { name: "Dr. Misbah Masood" },
      { name: "Dr. Arif Jemshed" },
      { name: "Dr. Sumera Butt" },
      { name: "Dr. Nasir Ali" },
      { name: "Dr. Asif Masood" },
      { name: "Dr. Humera Faheem" },
      { name: "Dr. Talha", detail: "CMH Lahore" },
      { name: "Dr. Azhar Rashid" },
      { name: "Dr. Qasim Butter" },
      { name: "Dr. Asgher H Asghar" },
      { name: "Dr. Abdul Samad" },
      { name: "Dr. Tabinda Sadaf" },
      { name: "Dr. Adnan Abdul Jabbar" },
      { name: "Dr. Numair" },
    ],
  },
  {
    title: "Patron",
    members: [{ name: "Prof. Abrar Ahmed Javed" }],
  },
  {
    title: "Scientific Committee",
    members: [
      { name: "Dr. Misbah Masood", detail: "Convenor" },
      { name: "Dr. Humera Faheem" },
      { name: "Dr. Azhar Rashid" },
      { name: "Dr. Sumera Butt" },
      { name: "Dr. Abbas Khokhar" },
      { name: "Dr. Usman" },
    ],
  },
  {
    title: "Accommodation / Hospitality Committee",
    members: [
      { name: "Dr. Imran Abdullah" },
      { name: "Dr. Rehan Abdullah" },
      { name: "Dr. Zohair" },
    ],
  },
  {
    title: "In-charge Audiovisual System and Media",
    members: [
      { name: "Dr. Zohair" },
      { name: "Dr. Rafia" },
      { name: "Mr. Fawad" },
      { name: "Mr. Abdullah" },
    ],
  },
  {
    title: "Coordinator — Technical Sessions",
    members: [
      { name: "Dr. Amira Shami" },
      { name: "Dr. Furrukh Rasheed" },
    ],
  },
];

export default function OncoCommitteesPage() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2023" />
      <main className="site-main directory-main onco-committees-main">
        <div className="main-inner">
          <div className="directory-page onco-committees-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/onco-2023">ONCO 2023</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO Committees</span>
            </nav>

            <header className="onco-committees-hero">
              <span className="onco-committees-eyebrow">24th Annual Cancer Congress</span>
              <h1>ONCO <span>Committees</span></h1>
              <p>
                The people and teams bringing the ONCO 2023 scientific program
                and congress experience together.
              </p>
              <div className="onco-committees-hero-footer">
                <span>Leadership · Science · Hospitality</span>
                <span>{committees.length} congress groups</span>
              </div>
            </header>

            <section className="onco-committees-directory" aria-labelledby="onco-committees-title">
              <div className="onco-committees-section-heading">
                <div>
                  <span className="onco-committees-eyebrow">ONCO 2023 · People behind the congress</span>
                  <h2 id="onco-committees-title">Committees &amp; Faculty</h2>
                </div>
                <Link href="/onco-2023">Back to ONCO 2023 <span aria-hidden="true">↗</span></Link>
              </div>

              <div className="onco-committees-grid">
                {committees.map((committee, index) => (
                  <article
                    className={`onco-committee-card${committee.featured ? " onco-committee-card-featured" : ""}`}
                    key={committee.title}
                  >
                    <header className="onco-committee-card-heading">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <h3>{committee.title}</h3>
                      <span className="onco-committee-member-count">
                        {String(committee.members.length).padStart(2, "0")}
                      </span>
                    </header>
                    <ul>
                      {committee.members.map((member) => (
                        <li key={`${member.name}-${member.detail ?? ""}`}>
                          <span className="onco-committee-member-dot" aria-hidden="true" />
                          <span>{member.name}</span>
                          {member.detail && <span className="onco-committee-member-detail">{member.detail}</span>}
                        </li>
                      ))}
                    </ul>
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
