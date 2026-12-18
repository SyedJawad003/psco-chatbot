import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Media Cell | PSCO",
  description:
    "Explore the PSCO Media Cell's web portal, cancer-prevention alerts, awareness campaigns and research updates.",
};

const mediaItems = [
  "Cancer Prevention alerts",
  "Awareness campaign text",
  "Recent updates text",
  "New studies/trials text",
];

const portalReferences = [
  "Basic Cancer Statistics",
  "Number of Machine based hospitals treating Cancer in Pakistan.",
  "Number of non-Machine based hospitals treating Cancer in Pakistan.",
  "Total radiotherapy Machines, Simulators, brachytherapy units",
  "Total Clinical Oncologists, Medical Oncologists, radiation Oncologists, Medical Physicists, Dosimeterits, RTTs.",
  "Special technique Based Units- Radiosurgery, Brachytherapy, TBI, CSI, Electron Therapy, etc",
];

export default function MediaCellPage() {
  return (
    <>
      <SiteHeader activeLabel="Media cell" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page media-cell-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/research-development">R &amp; D Wing</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Media Cell</span>
            </nav>
            <header className="directory-hero rd-detail-hero">
              <span className="directory-kicker">Information · awareness · updates</span>
              <h1>Media Cell</h1>
              <p>
                A space for PSCO cancer information, public awareness and
                research updates.
              </p>
              <div className="directory-hero-foot">
                <span>PSCO / MEDIA</span>
                <Link href="/cancer-prevention">Cancer Prevention <span aria-hidden="true">↗</span></Link>
              </div>
            </header>

            <section className="media-cell-content" aria-labelledby="media-cell-title">
              <div className="media-cell-heading">
                <span className="directory-kicker">Communication and information</span>
                <h2 id="media-cell-title">Media Cell</h2>
              </div>
              <ol className="media-cell-list">
                <li className="media-cell-portal">
                  <span className="media-cell-number">01</span>
                  <div>
                    <h3>PSCO Webportal Management Team</h3>
                    <p>PSCO webportal for the reference-</p>
                    <ul>
                      {portalReferences.map((reference) => (
                        <li key={reference}>{reference}</li>
                      ))}
                    </ul>
                  </div>
                </li>
                {mediaItems.map((item, index) => (
                  <li className="media-cell-item" key={item}>
                    <span className="media-cell-number">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                    <h3>{item}</h3>
                  </li>
                ))}
              </ol>
            </section>

            <aside className="media-cell-note">
              <span className="directory-kicker">Explore more</span>
              <p>Find PSCO’s prevention campaign and research information.</p>
              <div>
                <Link href="/cancer-prevention">Cancer Prevention <span aria-hidden="true">↗</span></Link>
                <Link href="/research-and-clinical-trials">Research and Clinical Trials <span aria-hidden="true">↗</span></Link>
              </div>
            </aside>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
