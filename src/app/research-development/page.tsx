import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "R & D Wing | PSCO",
  description:
    "Explore PSCO research, education and collaboration initiatives across the oncology community.",
};

const researchLinks = [
  {
    number: "01",
    title: "PSCO Relationship",
    description: "International partnerships, shared learning and stronger oncology networks.",
    href: "/psco-relationship",
  },
  {
    number: "02",
    title: "PSCO Education",
    description: "Learning opportunities for oncology professionals and care teams.",
    href: "/psco-education",
  },
  {
    number: "03",
    title: "Cancer Vaccination",
    description: "Knowledge and initiatives supporting cancer prevention.",
    href: "/cancer-vaccination",
  },
  {
    number: "04",
    title: "Cancer Prevention",
    description: "PSCO’s cancer-prevention and awareness campaign.",
    href: "/cancer-prevention",
  },
  {
    number: "05",
    title: "Radiosurgical Platform",
    description: "Explore advanced radiosurgical platforms and their role in care.",
    href: "/radiosurgery-platforms",
  },
  {
    number: "06",
    title: "Research and Clinical Trials",
    description: "Research activity and clinical trial opportunities.",
    href: "/research-and-clinical-trials",
  },
  {
    number: "07",
    title: "Media cell",
    description: "Stories, updates and media from the PSCO community.",
    href: "/media-cell",
  },
];

export default function ResearchDevelopmentPage() {
  return (
    <>
      <SiteHeader activeLabel="R & D Wing" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page research-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">R &amp; D Wing</span>
            </nav>
            <header className="directory-hero research-hero">
              <span className="directory-kicker">Research · education · collaboration</span>
              <h1>Better knowledge.<br />Stronger connections.</h1>
              <p>
                The PSCO Research &amp; Development Wing brings oncology
                professionals together to advance learning, exchange ideas and
                build partnerships that strengthen cancer care.
              </p>
              <div className="directory-hero-foot">
                <span>A national forum with an international outlook.</span>
                <span className="directory-hero-mark" aria-hidden="true">R&amp;D / PSCO</span>
              </div>
            </header>

            <section className="research-introduction" aria-labelledby="research-introduction-title">
              <div className="research-intro-label">
                <span className="directory-kicker">01 / Introduction</span>
                <h2 id="research-introduction-title">A connected oncology community.</h2>
              </div>
              <p>
                PSCO brings together a diverse international community of
                Clinical Oncologists, Radiation oncologists, Medical
                oncologists, Medical physicists and other healthcare
                professionals to encourage communication and interactive
                networking amongst one another, as well as to exchange
                first-hand scientific and research information on the latest
                developments in the field of Oncology.
              </p>
            </section>

            <section className="research-links-section" aria-labelledby="research-links-title">
              <div className="research-links-heading">
                <div>
                  <span className="directory-kicker">Explore the wing</span>
                  <h2 id="research-links-title">Ideas into impact.</h2>
                </div>
                <p>Discover the initiatives connecting oncology research, education and practice.</p>
              </div>
              <div className="research-link-grid">
                {researchLinks.map((item) => (
                  <Link
                    className="research-link-card"
                    href={item.href}
                    key={item.number}
                    target={item.href.startsWith("/") ? undefined : "_blank"}
                    rel={item.href.startsWith("/") ? undefined : "noreferrer"}
                  >
                    <span className="research-link-number">{item.number}</span>
                    <span className="research-link-arrow" aria-hidden="true">↗</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Link>
                ))}
              </div>
            </section>

            <aside className="research-outlook">
              <span className="research-outlook-mark" aria-hidden="true">PSCO</span>
              <div>
                <span className="directory-kicker">Looking ahead</span>
                <p>
                  As oncology continues to develop through new studies,
                  research and technologies, PSCO aims to broaden the scope of
                  this national forum and bring together those working across
                  clinical oncology, surgery, radiology, pathology and
                  multidisciplinary cancer care.
                </p>
                <p>
                  By changing conference locations, PSCO creates opportunities
                  for scientific exchange and sustainable national and
                  international collaborations.
                </p>
              </div>
            </aside>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
