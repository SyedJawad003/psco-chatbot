import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2017 Media | PSCO",
  description:
    "Browse photographs and memories from the ONCO 2017 cancer congress.",
};

const photoFiles = [
  "2017_36-150x150-1-150x150-1.jpg",
  "2017_37-150x150-1.jpg",
  "2017_38-150x150-1.jpg",
  "2017_39-150x150-1.jpg",
  "2017_40-150x150-1.jpg",
  "2017_41-150x150-1.jpg",
  "2017_42-150x150-1.jpg",
  "2017_43-150x150-1.jpg",
  "2017_44-150x150-1.jpg",
  "2017_45-150x150-1.jpg",
  "2017_46-150x150-1.jpg",
  "2017_47-150x150-1.jpg",
  "2017_48-150x150-1-150x150-1.jpg",
  "2017_49-150x150-1.jpg",
  "2017_50-150x150-1.jpg",
  "2017_51-150x150-1.jpg",
  "2017_52-150x150-1.jpg",
  "2017_53-150x150-1.jpg",
  "2017_54-150x150-1.jpg",
  "2017_55-150x150-1.jpg",
  "2017_56-150x150-1-150x150-1.jpg",
  "2017_62-150x150-1.jpg",
  "2017_63-150x150-1.jpg",
  "2017_64-150x150-1.jpg",
  "2017_65-150x150-1.jpg",
  "2017_66-150x150-1.jpg",
  "2017_67-150x150-1.jpg",
  "2017_68-150x150-1.jpg",
  "2017_69-150x150-1.jpg",
  "2017_70-150x150-1.jpg",
];

const photos = photoFiles.map((file, index) => ({
  src: `/images/onco-2017/${file}`,
  alt: `ONCO 2017 congress photograph ${index + 1}`,
}));

const galleryRows = [0, 1, 2].map((row) =>
  photos.filter((_, index) => index % 3 === row),
);

export default function Onco2017Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2017" />
      <main className="site-main directory-main onco-2017-main">
        <div className="main-inner">
          <div className="directory-page onco-2017-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2017</span>
            </nav>

            <header className="onco-2017-hero">
              <div>
                <span className="onco-2017-eyebrow">PSCO congress archive</span>
                <h1>ONCO <span>2017</span></h1>
                <p>
                  Moments, people and shared discoveries from the 21st Annual
                  Cancer Congress.
                </p>
              </div>
              <div className="onco-2017-photo-count">
                <strong>{photos.length}</strong>
                <span>congress<br />photographs</span>
              </div>
              <span className="onco-2017-watermark" aria-hidden="true">17</span>
              <div className="onco-2017-hero-footer">
                <span>Knowledge · Connection · Care</span>
                <span>Pakistan Society of Clinical Oncology</span>
              </div>
            </header>

            <section className="onco-2017-gallery" aria-labelledby="onco-2017-gallery-title">
              <div className="onco-2017-gallery-heading">
                <div>
                  <span className="onco-2017-eyebrow">The congress in pictures</span>
                  <h2 id="onco-2017-gallery-title">ONCO 2017 memories</h2>
                </div>
                <p>Three moving rows · {photos.length} photographs</p>
              </div>

              <div className="onco-2017-rows">
                {galleryRows.map((rowPhotos, rowIndex) => (
                  <div
                    className="onco-2017-lane"
                    aria-label={`ONCO 2017 photo row ${rowIndex + 1}`}
                    key={rowIndex}
                    role="group"
                    tabIndex={0}
                  >
                    <div className={`onco-2017-track onco-2017-track-${rowIndex + 1}`}>
                      {[0, 1].map((copy) => (
                        <div
                          className="onco-2017-track-group"
                          aria-hidden={copy === 1 ? true : undefined}
                          key={copy}
                        >
                          {rowPhotos.map((photo) => (
                            <figure className="onco-2017-photo" key={photo.src}>
                              <Image
                                src={photo.src}
                                alt={copy === 1 ? "" : photo.alt}
                                width={150}
                                height={150}
                                sizes="(max-width: 600px) 112px, 160px"
                              />
                            </figure>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="onco-2017-gallery-note">
                Hover over or focus a row to pause it. On touch screens, swipe
                horizontally to browse.
              </p>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
