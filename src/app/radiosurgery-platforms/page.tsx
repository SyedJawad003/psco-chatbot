import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Radiosurgery Platforms | PSCO",
  description:
    "Learn about radiosurgery platforms available in Pakistan and the centers and teams providing these services.",
};

const platformSections = [
  {
    id: "gamma-knife",
    number: "01",
    title: "Gamma Knife -ICON -2008",
    paragraphs: [
      "Neurospinal & Cancer Care Institute (NCCI) Karachi Pakistan:",
      "This is the Pioneer institute that started Radiosurgery in Pakistan in 2008.",
      "Gamma Knife Radiosurgery was the ambition of Pakistani Neurosurgeon Prof. A Sattar M Hashim,who took this bold decision to bring this expensive technology in Pakistan. He installed Two Radiosurgery units at his private center known as Neurospinal & Cancer Care Institute(NCCI)Karachi.",
      "Gamma Knife -4C later replaced with gamma knife ICON in 2017.",
      "Synergy-S , Linac based radiosurgery system for brain and body later upgraded with Agility Head in 2020.",
      "Dr Azhar Rashid emerged as a first Radiosurgeon of Pakistan from Oncology community and currently he is serving as Director, Linac Based Radiosurgery at NCCI.",
      "Very wel balanced expert Radiosurgery team started this radiosurgery center in 2008.",
      "Dr Aftab Ahmed (Neurosurgeon), Dr Naveed Ahmed (Radiologist), Mr. Usman Ahmed (Medical Physicist). Currently, Dr Abid Saleem (Neurosurgeon) is running Gamma Knife unit.",
      "NCCI has treated about 3500 patients on Gamma Knife and 2300 patients on Synergy-S during early 2020.",
      "Radiation Oncology and Neurosurgery Residents completing their rotations in this center.",
      "This center is also equipped with 60 Slicer PETCT, 90 cm Bore CT Simulator, 1.5 Tesla MRI, 0.3 Tesla MRI.",
    ],
  },
  {
    id: "synergy-s",
    number: "02",
    title: "Synergy-S",
    paragraphs: [
      "Synergy-S , Linac based radiosurgery system for brain and body later upgraded with Agility Head in 2020.",
      "Dr Azhar Rashid emerged as a first Radiosurgeon of Pakistan from Oncology community and currently he is serving as Director, Linac Based Radiosurgery at NCCI.",
      "Very wel balanced expert Radiosurgery team started this radiosurgery center in 2008.",
      "Dr Aftab Ahmed (Neurosurgeon), Dr Naveed Ahmed (Radiologist), Mr. Usman Ahmed (Medical Physicist). Currently, Dr Abid Saleem (Neurosurgeon) is running Gamma Knife unit.",
      "NCCI has treated about 3500 patients on Gamma Knife and 2300 patients on Synergy-S during early 2020.",
      "Radiation Oncology and Neurosurgery Residents completing their rotations in this center.",
      "This center is also equipped with 60 Slicer PETCT, 90 cm Bore CT Simulator, 1.5 Tesla MRI, 0.3 Tesla MRI.",
    ],
  },
  {
    id: "cyberknife",
    number: "03",
    title: "Cyberknife",
    paragraphs: [
      "During 2013, another landmark project of Cyberknife Radiosurgery was started by Dr Tariq Mehmood Radiologist at Jinnah Postgraduate Medical Center ( JPMC). This Center offers free of cost services.",
      "Most recently, another Cyberknife unit is installed at this center. Currently Three Clinical& Radiation Oncologists, Deptt of Radiologists and associated technologists team are serving here with dedication.",
    ],
  },
];

export default function RadiosurgeryPlatformsPage() {
  return (
    <>
      <SiteHeader activeLabel="Radiosurgical Platform" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page radiosurgery-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/research-development">R &amp; D Wing</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Radiosurgery Platforms</span>
            </nav>
            <header className="directory-hero rd-detail-hero">
              <span className="directory-kicker">Precision · technology · expertise</span>
              <h1>Radiosurgery Platforms</h1>
              <p>
                An overview of the radiosurgical platforms and services
                described by PSCO.
              </p>
              <div className="directory-hero-foot">
                <span>PSCO / RADIOSURGERY</span>
                <Link href="/research-and-clinical-trials">Research and Clinical Trials <span aria-hidden="true">↗</span></Link>
              </div>
            </header>

            <section className="radiosurgery-intro" aria-labelledby="radiosurgery-intro-title">
              <span className="directory-kicker">Available in Pakistan</span>
              <h2 id="radiosurgery-intro-title">Radiosurgery Platforms in Pakistan</h2>
              <p>Following are the radiosurgical plate forms are available in Pakistan:</p>
              <nav className="radiosurgery-index" aria-label="Radiosurgery platforms">
                {platformSections.map((platform) => (
                  <a href={`#${platform.id}`} key={platform.id}>
                    <span>{platform.number}</span>
                    {platform.title}
                    <span aria-hidden="true">↘</span>
                  </a>
                ))}
              </nav>
            </section>

            <div className="radiosurgery-platform-list">
              {platformSections.map((platform) => (
                <section
                  className="radiosurgery-platform"
                  id={platform.id}
                  key={platform.id}
                  aria-labelledby={`${platform.id}-title`}
                >
                  <div className="radiosurgery-platform-heading">
                    <span>{platform.number}</span>
                    <h2 id={`${platform.id}-title`}>{platform.title}</h2>
                  </div>
                  <div className="radiosurgery-platform-copy">
                    {platform.paragraphs.map((paragraph, index) => (
                      <p
                        className={index === 0 && platform.id === "gamma-knife" ? "radiosurgery-location" : undefined}
                        key={`${platform.id}-${index}`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
              <p className="radiosurgery-closing">
                Following are the radiosurgical plate forms are available in Pakistan:
              </p>
            </div>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
