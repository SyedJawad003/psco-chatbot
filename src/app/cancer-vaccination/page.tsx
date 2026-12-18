import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Cancer Vaccination | PSCO",
  description:
    "PSCO cancer vaccination information, cervical cancer prevention and CDC adult vaccination schedule reference.",
};

const vaccineRows = [
  {
    cancer: "Cervical Cancer",
    vaccine: "CERVARIX",
    manufacturer: "GSK",
    tradePrice: "Rs: 3995",
    retailPrice: "Rs: 4700",
    schedule: "0,1,6 Mo",
    eligible: "9-45 yrs old females",
    reference: "Pakistan Drug Manual 2019",
  },
  {
    cancer: "Liver Cancer (Hepatitis B)",
    vaccine: "ENGERIX-B 10 mcg",
    manufacturer: "GSK",
    tradePrice: "Rs: 190",
    retailPrice: "Rs: 223",
    schedule: "0,1,2 Mo",
    eligible: "<10 yrs",
    reference: "Pakistan Drug Manual 2019",
  },
  {
    cancer: "Liver Cancer (Hepatitis B)",
    vaccine: "ENGERIX-B 20mcg",
    manufacturer: "GSK",
    tradePrice: "Rs: 314",
    retailPrice: "Rs: 369",
    schedule: "0,1,6 Mo",
    eligible: "10 yrs and above",
    reference: "Pakistan Drug Manual 2019",
  },
];

const cervicalCancerRisks = [
  {
    title: "Human papilloma virus (HPV) infection",
    text: "This is most important risk factor for cervical cancer. Infection with HPV is common. Many people get infected with HPV when they become sexually active. Infection with HPV may arrest and eradicated by body immune system, but sometimes it may not. It is said that HPV remain in body in dormant (sleepy) form for many years (up to >20 years). There are +100 strains (types) of HPV. Good news is that not all types are associated with cancer. HPV16 & HPV 18 are more frequently associated with cervical cancer.",
    extra:
      "When a person starts sex at early age (<18 years) or having multiple sexual partners, that person is having high probability of getting infected with high risk strains of HPV ( i.e. HPV 16, 18)",
  },
  {
    title: "Immune System Deficiency",
    text: "Women with deficient (lower) immune system having high risk of developing cervical cancer. Lower immune system could be due to prolong use of steroid, in organ transplanted persons, in persons received treatment of some other cancer in near past or due to HIV (human immunodeficiency virus). Whatever the reason of immune system deficiency, an immunodeficient individual would not be able to fight with HPV infection (which is very common) and may have Cervical cancer.",
  },
  {
    title: "Sexually Transmittable Diseases",
    text: "Women having sexually transmittable diseases (STDs) or having a sexual partner suffering with STD having high risk of developing cervical cancer.",
  },
  {
    title: "Smoking",
    text: "Smoker women are at double risk of developing cervical cancer.",
  },
  {
    title: "Lower Socioeconomical status",
    text: "Cervical cancer is more seen in women belongs to poor socioeconomical status. One reason behind this is probably this group of women has less access to health care providers and screening systems. Another reason is early start of sexual activity and multiple sexual partners.",
  },
  {
    title: "Oral Contraceptive Use",
    text: "Oral contraceptive ( birth control pills) may be associated with cervical cancer development suggested by some research studies, but actual phenomenon is not well understood. More studies are required.",
  },
  {
    title: "Diet",
    text: "Diet deficient in fruits and vegetables is not balanced; it leads to deficient immune system and increased risk of cervical cancer.",
  },
];

export default function CancerVaccinationPage() {
  return (
    <>
      <SiteHeader activeLabel="Cancer Vaccination" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page vaccination-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/research-development">R &amp; D Wing</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Cancer Vaccination</span>
            </nav>

            <header className="directory-hero vaccination-hero">
              <span className="directory-kicker">Prevention / protection / awareness</span>
              <h1>Protecting health through vaccination.</h1>
              <p>
                Explore the vaccine information and cervical cancer awareness
                material shared by PSCO.
              </p>
              <div className="directory-hero-foot">
                <span>Reference information for patients and care teams</span>
                <span className="directory-hero-mark" aria-hidden="true">PSCO / PREVENTION</span>
              </div>
            </header>

            <section className="vaccination-table-section" aria-labelledby="vaccination-table-title">
              <div className="vaccination-section-heading">
                <div>
                  <span className="directory-kicker">PSCO reference</span>
                  <h2 id="vaccination-table-title">Cancer Vaccinations</h2>
                </div>
                <p className="vaccination-archive-note">
                  Prices and schedules below are reproduced from the
                  Pakistan Drug Manual 2019 reference and may no longer be current.
                  Please confirm current recommendations and pricing with a
                  qualified healthcare professional.
                </p>
              </div>
              <div className="vaccination-table-scroll" role="region" aria-label="Cancer vaccination reference table" tabIndex={0}>
                <table className="vaccination-table">
                  <thead>
                    <tr>
                      <th scope="col">Cancer Type</th>
                      <th scope="col">Vaccine</th>
                      <th scope="col">Manufacturer</th>
                      <th scope="col">Trade Price</th>
                      <th scope="col">Retail Price</th>
                      <th scope="col">Schedule</th>
                      <th scope="col">Who Should Get Vaccinated</th>
                      <th scope="col">References</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vaccineRows.map((row) => (
                      <tr key={row.vaccine}>
                        <td>{row.cancer}</td>
                        <td>{row.vaccine}</td>
                        <td>{row.manufacturer}</td>
                        <td>{row.tradePrice}</td>
                        <td>{row.retailPrice}</td>
                        <td>{row.schedule}</td>
                        <td>{row.eligible}</td>
                        <td>{row.reference}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="cdc-section" aria-labelledby="cdc-guidelines-title">
              <div className="vaccination-section-heading">
                <div>
                  <span className="directory-kicker">Adult immunization schedule</span>
                  <h2 id="cdc-guidelines-title">CDC Guidelines for Vaccination</h2>
                </div>
                <p>
                  Reference chart supplied with this page. Recommendations can
                  change; consult the latest guidance and a healthcare
                  professional for decisions about individual vaccination.
                </p>
              </div>
              <figure className="cdc-chart">
                <Image
                  src="/images/cdc-adult-immunization-schedule.png"
                  alt="CDC adult immunization schedule chart organized by age group, from ages 19 through 65 years and older"
                  width={1128}
                  height={765}
                  sizes="(max-width: 900px) 100vw, 1100px"
                />
                <figcaption>
                  CDC adult vaccination schedule reference, 2024–2025 chart
                  provided by PSCO.
                </figcaption>
              </figure>
            </section>

            <section className="cervical-overview" aria-label="Cervical cancer information">
              <article className="cervical-intro-card">
                <span className="directory-kicker">Understanding cervical health</span>
                <h2>What is cervix?</h2>
                <p>
                  Cervix is lower part of uterus (womb). It is a narrow canal
                  shaped, made up of strong muscles. Cervix lies in lower part
                  of female body with urinary bladder in front of it and rectum
                  behind.
                </p>
                <p>
                  Cervix provides passage for menstrual blood to flow out of
                  uterus (womb) into vagina. It allows sperm to enter from vagina
                  to uterus and Fallopian tubes. It is the main canal the fetus
                  has to travel before take birth.
                </p>
              </article>
              <article className="cervical-intro-card cervical-cancer-card">
                <span className="directory-kicker">Know the signs</span>
                <h2>What is Cervical Cancer?</h2>
                <p>
                  When there is uncontrolled proliferation of cells of cervix
                  called cervical Cancer. At initial stages of cervical cancer
                  victim may not feel any sign or symptom but with advancement
                  of disease person may experience spotting, bleeding, pain in
                  lower body, passage of clots, urinary difficulties,
                  difficulty in passing stool or uncontrolled urination/
                  defecation etc.
                </p>
              </article>
            </section>

            <section className="cervical-risk-section" aria-labelledby="cervical-risk-title">
              <span className="directory-kicker">Risk awareness</span>
              <h2 id="cervical-risk-title">Who is at Risk of Cervical Cancer?</h2>
              <p className="cervical-risk-intro">
                Risk means a person is having increased chances of developing a
                particular disease/cancer. The etiology (cause of cancer) is
                multifactorial (i.e many factors contribute). Few are:
              </p>
              <div className="cervical-risk-list">
                {cervicalCancerRisks.map((risk, index) => (
                  <article className="cervical-risk-item" key={risk.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{risk.title}</h3>
                      <p>{risk.text}</p>
                      {risk.extra && <p>{risk.extra}</p>}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="cervical-prevention-grid">
              <article className="cervical-prevention-card">
                <span className="directory-kicker">Prevention</span>
                <h2>Is Cervical Cancer Preventable?</h2>
                <p>
                  Of course yes! Prevention of risk factors help prevention of
                  cervical cancer. This is called passive prevention. Good news
                  is that for such a morbid disease Active prevention by
                  vaccination is also established now. Cervarix is the vaccine
                  available for this purpose (US approved 2009)
                </p>
              </article>
              <article className="cervical-prevention-card">
                <span className="directory-kicker">Vaccination awareness</span>
                <h2>Who Should Get Vaccination for Cervical Cancer?</h2>
                <ul>
                  <li>Girls aged 9 years or more</li>
                  <li>All brides to be</li>
                  <li>Women having &gt;1 sexual partner</li>
                  <li>Women married to person having multiple sexual partners</li>
                </ul>
              </article>
            </section>

            <div className="vaccination-next-link">
              <span>Learn about the wider PSCO prevention initiative</span>
              <Link href="/cancer-prevention">Cancer Prevention <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
