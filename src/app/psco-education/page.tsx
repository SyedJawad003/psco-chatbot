import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { LearningProgramCarousel } from "@/components/LearningProgramCarousel";

export const metadata: Metadata = {
  title: "PSCO Education | PSCO",
  description:
    "Explore PSCO education priorities and programs for oncology professionals, trainees, care teams and patients.",
};

const focusAreas = [
  "Residents & PG Corner",
  "Physics & RTTs",
  "Oncology Nurses & Paramedics",
  "Patients",
];

const educationPrograms = [
  {
    number: "01",
    title: "National Clinical Oncology Guidelines",
    paragraphs: [
      "Its long awaited that PSCO should have “National Clinical Oncology Guidelines” local guidelines to practice safe Clinical/Radiation Oncology in the country with limited resources without compromising the quality of life and survivals.",
      "To start with the most frequent cancers, Head and Neck and Breast cancer guidelines to complete within 12 months.",
    ],
  },
  {
    number: "02",
    title: "National Clinical Oncology Syllabus",
    paragraphs: [
      "Academic council may develop “National Clinical Oncology Syllabus” that will be a minimum information for a candidate to practice safe Clinical/radiation oncology in the country. The need of this document is to develop the expertise at the uniform information levels that required to practice Clinical/radiation oncology safely in the country, whatever the qualification in oncology they have.",
    ],
  },
  {
    number: "03",
    title: "PSCO- National Post Graduate Forums",
    paragraphs: [
      "CPSP- College of Physcians& Surgeons Pakistan:",
      "PSCO bridges the faculty of Radiotherapy and supervisors/Fellows to make a training more uniform, friendly on worldwide standards for the residents.",
      "PSCO will work like a supply line to the faculty for development / review of MCQs, development of TOACS stations. Also get involved in Review of TOS, accreditation, and examination issues.",
    ],
  },
  {
    number: "04",
    title: "PSCO-Grants",
    list: ["National Programs", "International Placements"],
  },
  {
    number: "05",
    title: "Newsletter-Monthly/ Magazine- Quarterly",
    list: [
      "Workshops",
      "Symposia",
      "Conferences",
      "Certifications for good standing Oncologists",
      "Fellowship programs",
    ],
  },
];

export default function PscoEducationPage() {
  return (
    <>
      <SiteHeader activeLabel="PSCO Education" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page learning-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/research-development">R &amp; D Wing</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">PSCO Education</span>
            </nav>

            <header className="directory-hero learning-hero">
              <span className="directory-kicker">PSCO / Education</span>
              <h1>Learning that strengthens cancer care.</h1>
              <p>
                PSCO education brings learning and professional development
                together for oncology teams, trainees and the people they care
                for.
              </p>
              <div className="directory-hero-foot">
                <span>Knowledge · training · professional growth</span>
                <span className="directory-hero-mark" aria-hidden="true">PSCO / LEARN</span>
              </div>
            </header>

            <section className="learning-focus" aria-labelledby="learning-focus-title">
              <div>
                <span className="directory-kicker">Our primary focus</span>
                <h2 id="learning-focus-title">Education for every part of the care community.</h2>
              </div>
              <ul className="learning-focus-list">
                {focusAreas.map((area, index) => (
                  <li key={area}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {area}
                  </li>
                ))}
              </ul>
            </section>

            <section className="learning-programs" aria-labelledby="learning-programs-title">
              <div className="learning-section-heading">
                <span className="directory-kicker">Developing programs</span>
                <h2 id="learning-programs-title">Building knowledge into practice.</h2>
              </div>
              <LearningProgramCarousel programs={educationPrograms} />
            </section>

            <section className="learning-college" aria-labelledby="learning-college-title">
              <span className="directory-kicker">A vision for the future</span>
              <h2 id="learning-college-title">Concept of “College of Clinical Oncology Pakistan- CCOP”</h2>
              <p>
                Moreover, I wish that PSCO may develop enough in future that it
                provides the best human resource and expertise to the country to
                manage cancer patients. This may be possible by establishing
                “College of Clinical Oncology Pakistan- CCOP”.This college will
                cater all the non-surgical specialties practicing in the
                country for cancer patients.
              </p>
            </section>

            <div className="learning-next-link">
              <span>Continue exploring the R &amp; D Wing</span>
              <Link href="/cancer-vaccination">Cancer Vaccination <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
