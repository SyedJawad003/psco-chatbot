import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2013 Media | PSCO",
  description: "Explore photographs and memories from the ONCO 2013 congress.",
};

const photoFiles = [
  "2013_1-200x300-1.jpg",
  "2013_2-200x300-1.jpg",
  "2013_3-200x300-1.jpg",
  "2013_4-200x300-1.jpg",
  "2013_5-200x300-1.jpg",
  "2013_6-300x200-1.jpg",
  "2013_7-200x300-1.jpg",
  "2013_8-200x300-1.jpg",
  "2013_9-300x200-1.jpg",
  "2013_10-300x200-1.jpg",
  "2013_11-300x200-1.jpg",
  "2013_12-300x200-1.jpg",
  "2013_13-300x200-1.jpg",
  "2013_14-300x200-1.jpg",
  "2013_15-300x200-1.jpg",
  "2013_16-300x200-1.jpg",
  "2013_17-300x200-1.jpg",
  "2013_18-300x200-1.jpg",
  "2013_19-300x200-1.jpg",
  "2013_21-300x200-1.jpg",
  "2013_22-300x200-1.jpg",
  "2013_23-300x200-1.jpg",
  "2013_24-300x200-1.jpg",
  "2013_25-300x200-1.jpg",
  "2013_26-300x200-1.jpg",
  "2013_27-300x200-1.jpg",
];

const photos = photoFiles.map((file, index) => ({
  src: `/images/onco-2013/${file}`,
  alt: `ONCO 2013 congress photograph ${index + 1}`,
}));

const galleryRows = [0, 1, 2].map((row) =>
  photos.filter((_, index) => index % 3 === row),
);

export default function Onco2013Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2013" />
      <main className="site-main directory-main onco-2013-main">
        <div className="main-inner">
          <div className="directory-page onco-2013-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2013</span>
            </nav>

            <header className="onco-2013-hero">
              <div className="onco-2013-hero-copy">
                <span className="onco-2013-eyebrow">PSCO congress archive</span>
                <h1>ONCO <span>2013</span></h1>
                <p>
                  Revisit the people and moments from the 18th Cancer Congress,
                  celebrating hope through oncology.
                </p>
              </div>
              <div className="onco-2013-photo-count">
                <strong>{photos.length}</strong>
                <span>archived<br />photographs</span>
              </div>
              <span className="onco-2013-watermark" aria-hidden="true">13</span>
              <div className="onco-2013-hero-footer">
                <span>Knowledge · Connection · Care</span>
                <span>Pakistan Society of Clinical Oncology</span>
              </div>
            </header>

            <section
              className="onco-2013-gallery"
              aria-labelledby="onco-2013-gallery-title"
            >
              <div className="onco-2013-gallery-heading">
                <div>
                  <span className="onco-2013-eyebrow">The congress in pictures</span>
                  <h2 id="onco-2013-gallery-title">ONCO 2013 memories</h2>
                </div>
                <p>Three rows · {photos.length} photographs</p>
              </div>

              <div className="onco-2013-rows">
                {galleryRows.map((rowPhotos, rowIndex) => (
                  <div
                    className="onco-2013-lane"
                    aria-label={`ONCO 2013 photo row ${rowIndex + 1}`}
                    key={rowIndex}
                    role="group"
                    tabIndex={0}
                  >
                    <div className={`onco-2013-track onco-2013-track-${rowIndex + 1}`}>
                      {[0, 1].map((copy) => (
                        <div
                          className="onco-2013-track-group"
                          aria-hidden={copy === 1 ? true : undefined}
                          key={copy}
                        >
                          {rowPhotos.map((photo) => (
                            <figure className="onco-2013-photo" key={photo.src}>
                              <Image
                                src={photo.src}
                                alt={copy === 1 ? "" : photo.alt}
                                width={300}
                                height={200}
                                sizes="(max-width: 600px) 112px, 165px"
                              />
                            </figure>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="onco-2013-gallery-note">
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
