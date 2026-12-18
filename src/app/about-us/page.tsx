import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "About Us | PSCO",
  description:
    "Learn about PSCO, its vision and mission, past presidents, committees and objectives.",
};

const pastPresidents = [
  {
    name: "Prof. Ghulam Sarwar",
    years: "1999-2002",
    image: "/images/past-presidents/ghulam-sarwar.png",
  },
  {
    name: "Prof. Abrar Ahmed",
    years: "2002-2008",
    image: "/images/past-presidents/abrar-ahmed.png",
  },
  {
    name: "Prof Ahmed Usman",
    years: "2008-2010",
    image: "/images/past-presidents/ahmed-usman.png",
  },
  {
    name: "Prof Dr Shaharyar",
    years: "2010-2014",
    image: "/images/past-presidents/shaharyar.png",
  },
  {
    name: "Dr Arif Jamshed",
    years: "2014-2016",
    image: "/images/past-presidents/arif-jamshed.png",
  },
  {
    name: "Dr. Muhammad Faheem",
    years: "2016-2024",
    image: "/images/past-presidents/muhammad-faheem.png",
  },
];

const executiveCouncil = [
  ["Patron in Chief", "Prof. S Hassan Manzoor Zaidi"],
  ["Patron", "Prof. Abrar Ahmed Javed"],
  ["Board of Directors", "Prof. S Hassan Manzoor Zaidi, Dr. Muhammad Faheem, Dr. Asghar H Asghar"],
  ["President", "Dr. Azhar Rashid"],
  ["Senior Vice President", "Dr. Humera Mahmood"],
  ["Vice President", "Dr. Nasir Ali"],
  ["Gen. Secretary", "Dr. Rab Nawaz Maken"],
  ["Joint Secretary", "Dr. Abdul Mateen"],
  ["R & D Secretary", "Dr. Salman Arif"],
  ["Regional Councilor Punjab", "Dr. Asif Masood"],
  ["Regional Councilor Sindh", "Dr. Ameen Abbasi"],
  ["Regional Councilor KPK", "Dr. Irfan Haider"],
  ["Regional Councilor Balochistan", "Dr. Feroz Khan Achakzai"],
  ["Regional Councilor Overseas", "Dr. Waqas Ishtiaq Ali"],
];

const organizationGroups = [
  {
    title: "Board of Directors",
    members: ["Prof. S Hassan Manzoor Zaidi", "Dr. Mohammad Faheem", "Dr. Asghar H Asghar"],
  },
  {
    title: "Founding Members",
    members: [
      "Prof. Abrar Ahmed Javed",
      "Prof. Syed Hassan Manzoor Zaidi",
      "Prof. Abrar Ahmed Javed",
      "Prof. Dr. Shaharyar",
      "Dr. Zafar Allaudin",
    ],
  },
  {
    title: "Education Committee",
    members: ["Dr. Humera Mahmood", "Dr. Ameen Abbasi", "Dr. Feroz Khan Achakzai"],
  },
  {
    title: "Scientific Committee",
    members: ["Dr. Salman Arif", "Dr. Irfan Haider"],
  },
  {
    title: "Constitution Amendment Committee",
    members: ["Dr. Azhar Rashid", "Dr. Muhammad Faheem", "Dr. Nasir Ali"],
  },
  {
    title: "Membership Committee",
    members: ["Dr. Abdul Mateen", "Dr. Asghar H Asghar", "Dr. Asif Masood"],
  },
  {
    title: "Annual Audit Committee",
    members: ["Dr. Ahsan Mahmood", "Dr. Muhammad Ali Memon", "Dr. Rab Nawaz Maken"],
  },
];

const objectives = [
  {
    title: "Serve and Promote",
    description:
      "To serve and promote the cause of specialty of clinical oncology and allied sciences involved in the treatment of cancer.",
  },
  {
    title: "Community Service",
    description:
      "To provide the service to the community by applying the diagnostic, therapeutic and research potential of this specialty.",
  },
  {
    title: "Academic Activities",
    description:
      "To promote the academic activities in the field of Clinical Oncology and allied sciences at under-graduate & postgraduate level.",
  },
  {
    title: "Member Support",
    description:
      "To promote the rights and interests of its members including teachers and consultants working in clinical oncology.",
  },
  {
    title: "Radiation Awareness",
    description: "To promote awareness about the biological effects of radiation.",
  },
  {
    title: "Research",
    description:
      "To design and conduct research in its different fields and to promote research activities by providing assistance.",
  },
  {
    title: "Early Detection",
    description:
      "To promote the awareness about prevention and early detection of cancer among physicians and public.",
  },
  {
    title: "Training & Education",
    description:
      "To organize training courses for the trainees in different fields and promote continued medical/professional education.",
  },
  {
    title: "Collaboration",
    description:
      "To work in collaboration with different awarding bodies in achieving better educational and training standards.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <SiteHeader activeLabel="About Us" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page about-us-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>About</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About Us</span>
            </nav>

            <header className="directory-hero about-us-hero">
              <span className="directory-kicker">Pakistan Society of Clinical Oncology</span>
              <h1>About PSCO</h1>
              <p>
                A community of cancer-care professionals advancing clinical
                oncology through knowledge, service and collaboration.
              </p>
              <div className="directory-hero-foot">
                <span>People · purpose · progress</span>
                <span className="directory-hero-mark" aria-hidden="true">PSCO / ABOUT</span>
              </div>
            </header>

            <section className="about-foundation" aria-label="Introduction, vision and mission">
              <article className="about-introduction">
                <span className="directory-kicker">Introduction</span>
                <h2>A society for the people advancing cancer care.</h2>
                <p>
                  PSCO is the largest body to represent all the specialists
                  treating cancer patients in the country. Since the birth of
                  PSCO, Society members are increasing day by day from the
                  various disciplines: clinical oncologists, radiation
                  oncologists, medical oncologists, nuclear physicians,
                  hematologists, pediatric oncologists, surgical oncologists,
                  medical physicists, radiotherapy technologists, and
                  specialist nurses trained in cancer patient management are
                  the part of the society.Clinical oncologists are specialist
                  doctors who treat cancer patients with radiotherapy and
                  systemic therapy including chemotherapy, hormone therapy,
                  targeted agents, immunotherapy, biologic agents, etc, without
                  using surgery.
                </p>
                <p>
                  Clinical oncologists are actively involved in the management
                  of all types of cancer patients in the country in a cost
                  effective manner. They work closely with other colleagues
                  and focus to develop multidisciplinary teams and tumor board
                  meetings to improve the cancer patient management.
                </p>
                <Link className="about-member-link" href="/#membership">
                  Become a Member <span aria-hidden="true">↗</span>
                </Link>
              </article>

              <div className="about-purpose-column">
                <article className="about-purpose-card">
                  <span className="directory-kicker">Our direction</span>
                  <h2>Vision</h2>
                  <p>
                    PSCO dedicates for the improvement of quality of cancer
                    Care in the country and worldwide. PSCO enhances the
                    understanding of practice of clinical oncology as a best
                    cost effective cancer management in resource restricted
                    countries. PSCO promotes dissemination of knowledge of
                    cancer care to patients and the public by promoting
                    prevention, screening programs and adequate disease related
                    information. PSCO promotes the structured postgraduate
                    training programs for the persons involved in clinical
                    cancer care and research. PSCO maintains liaisons with
                    other oncology societies, cancer forums, universities,
                    patient groups, radiotherapy machine vendors and
                    pharmaceutical industry where appropriate. PSCO promotes
                    innovation, research, and dissemination of science and
                    technology in Clinical Oncology through its congresses,
                    symposia, educational workshops, courses and publications
                  </p>
                </article>
                <article className="about-mission-card">
                  <span className="directory-kicker">Our purpose</span>
                  <h2>Mission Statement</h2>
                  <p>
                    To serve and promote the cause of specialty of clinical
                    oncology and allied sciences involved in the treatment of
                    cancer.
                  </p>
                </article>
              </div>
            </section>

            <section className="past-presidents-section" aria-labelledby="past-presidents-title">
              <div className="about-section-heading">
                <div>
                  <span className="directory-kicker">Leadership through the years</span>
                  <h2 id="past-presidents-title">Past Presidents</h2>
                </div>
                <span className="past-presidents-count">1999 — 2024</span>
              </div>
              <div className="past-presidents-grid">
                {pastPresidents.map((president, index) => (
                  <article className="past-president-card" key={president.name}>
                    <div className="past-president-photo">
                      <Image
                        src={president.image}
                        alt={president.name}
                        fill
                        loading="eager"
                        unoptimized
                        sizes="(max-width: 600px) 42vw, (max-width: 900px) 28vw, 15vw"
                      />
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3>{president.name}</h3>
                    <p>{president.years}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="about-governance" aria-label="Council and committees">
              <article className="about-council-card">
                <div className="about-section-heading">
                  <div>
                    <span className="directory-kicker">Leadership</span>
                    <h2>Executive Council</h2>
                  </div>
                  <Link href="/executive-council">View council <span aria-hidden="true">↗</span></Link>
                </div>
                <dl className="about-council-list">
                  {executiveCouncil.map(([role, name]) => (
                    <div key={role}>
                      <dt>{role}</dt>
                      <dd>{name}</dd>
                    </div>
                  ))}
                </dl>
              </article>
              <div className="about-organization-groups">
                {organizationGroups.map((group) => (
                  <article className="about-organization-card" key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>
                      {group.members.map((member, index) => (
                        <li key={`${group.title}-${index}`}>{member}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="about-objectives-section" aria-labelledby="about-objectives-title">
              <div className="about-section-heading about-objectives-heading">
                <div>
                  <span className="directory-kicker">What guides our work</span>
                  <h2 id="about-objectives-title">Our Objectives</h2>
                </div>
              </div>
              <div className="about-objectives-grid">
                {objectives.map((objective, index) => (
                  <article className="about-objective-card" key={objective.title}>
                    <div className="about-objective-heading">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <h3>{objective.title}</h3>
                    </div>
                    <p>{objective.description}</p>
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
