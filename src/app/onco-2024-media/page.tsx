import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2024 Media | PSCO",
  description:
    "Highlights and memories from ONCO 2024, the 25th Annual Cancer Congress hosted by PSCO.",
};

const moments = [
  {
    src: "/images/onco-2024-media/onco-2024-award-presentation.png",
    alt: "ONCO 2024 congress organizers presenting an award on stage",
    caption: "Celebrating contributions to oncology",
    className: "onco-2024-media-award",
  },
  {
    src: "/images/onco-2024-media/onco-2024-keynote.png",
    alt: "A speaker sharing research at the ONCO 2024 podium",
    caption: "Ideas shaping the future of care",
    className: "onco-2024-media-keynote",
  },
  {
    src: "/images/onco-2024-media/onco-2024-opening-ceremony.png",
    alt: "Guests gathered beneath the PSCO congress entrance arch",
    caption: "A congress brought together",
    className: "onco-2024-media-opening",
  },
  {
    src: "/images/onco-2024-media/onco-2024-ribbon-cutting.png",
    alt: "PSCO leaders and guests opening the ONCO 2024 exhibition",
    caption: "Opening the exhibition",
    className: "onco-2024-media-ribbon",
  },
];

export default function Onco2024MediaPage() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2024 Media" />
      <main className="site-main directory-main onco-2024-media-main">
        <div className="main-inner">
          <div className="directory-page onco-2024-media-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2024 Media</span>
            </nav>

            <header className="onco-2024-media-hero">
              <div className="onco-2024-media-hero-copy">
                <span className="onco-2024-media-eyebrow">The congress, remembered</span>
                <h1>ONCO 2024 <span>MEDIA</span></h1>
                <p>Moments from the 25th Annual Cancer Congress</p>
              </div>
              <div className="onco-2024-media-hero-mark" aria-hidden="true">
                <span>PSCO</span>
                <strong>25</strong>
                <span>YEARS OF ONCO</span>
              </div>
              <span className="onco-2024-media-orbit onco-2024-media-orbit-one" aria-hidden="true" />
              <span className="onco-2024-media-orbit onco-2024-media-orbit-two" aria-hidden="true" />
            </header>

            <section className="onco-2024-media-gallery" aria-labelledby="onco-2024-media-gallery-title">
              <div className="onco-2024-media-heading">
                <div>
                  <span className="onco-2024-media-eyebrow">Highlights from the congress</span>
                  <h2 id="onco-2024-media-gallery-title">ONCO 2024</h2>
                </div>
                <span className="onco-2024-media-photo-count">04 <span>moments</span></span>
              </div>

              <div className="onco-2024-media-mosaic">
                {moments.map((moment, index) => (
                  <figure className={`onco-2024-media-photo ${moment.className}`} key={moment.src}>
                    <Image
                      src={moment.src}
                      alt={moment.alt}
                      width={1024}
                      height={683}
                      priority={index === 0}
                      sizes={index === 0
                        ? "(max-width: 700px) 100vw, 60vw"
                        : "(max-width: 700px) 100vw, 40vw"}
                    />
                    <figcaption>
                      <span>0{index + 1}</span>
                      <strong>{moment.caption}</strong>
                    </figcaption>
                  </figure>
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
