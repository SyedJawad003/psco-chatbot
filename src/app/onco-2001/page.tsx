import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2001 Media | PSCO",
  description: "Browse photographs from the 8th Biennial Cancer Conference.",
};

const photoFiles = [
  "39254646a38-300x200-1-rbu02cb8wslcoqe49x5e59a83vtorau0oyy9ygkz8c.jpg",
  "41212329a12-300x200-1-rbu02d933mmn0ccr4fk0pr1op9p1yzxr13lrfqjl24.jpg",
  "49344591a20-300x200-1-rbu02afkj4is1igukwc509rax42ybwmk0pnazwnrks.jpg",
  "57135402a33-300x200-1-rbu02bdepyk2d4fhfeqrkririhybjlqacuash6mdek.jpg",
  "3822397832-300x200-1-rbu02hya1st2me5xczl5k7uzo71w1hgepqv6u4cm70.jpg",
  "4119530855-300x200-1-rbu02hya1st2me5xczl5k7uzo71w1hgepqv6u4cm70.jpg",
  "4854145850-300x200-2-rbu02g2lo4qhz68nnyrwf8c2hfb5m38y1hk7vkfejg.jpg",
  "6567254819-300x200-1-rbu02h0fuyrsas7aih6izq3j2t6itscodm7pcue0d8.jpg",
  "6991401536-300x200-1-rbu02f4rhap7nka0tgd9uqklw1fsee57pcwqeagspo.jpg",
  "7694240627-300x200-1-rbu02g2lo4qhz68nnyrwf8c2hfb5m38y1hk7vkfejg.jpg",
  "8798867617-300x200-1-rbu02f4rhap7nka0tgd9uqklw1fsee57pcwqeagspo.jpg",
  "29701037a11-300x200-1-rbu02e6xagnxbybdyxyna8t5ankf6p1hd898x0i6vw.jpg",
  "37131417a8-1-300x200-1-rbu02d933mmn0ccr4fk0pr1op9p1yzxr13lrfqjl24.jpg",
  "37525352a35-300x200-1-rbu02cb8wslcoqe49x5e59a83vtorau0oyy9ygkz8c.jpg",
];

const photos = photoFiles.map((file, index) => ({
  src: `/images/onco-2001/${file}`,
  alt: `ONCO 2001 conference photograph ${index + 1}`,
}));

const galleryRows = [0, 1].map((row) =>
  photos.filter((_, index) => index % 2 === row),
);

export default function Onco2001Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2001" />
      <main className="site-main directory-main onco-2001-main">
        <div className="main-inner">
          <div className="directory-page onco-2001-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2001</span>
            </nav>

            <header className="onco-2001-hero">
              <span className="onco-2001-eyebrow">PSCO congress archive</span>
              <h1>ONCO <span>2001</span></h1>
              <p>Moments from the 8th Biennial Cancer Conference</p>
              <span className="onco-2001-watermark" aria-hidden="true">01</span>
            </header>

            <section className="onco-2001-gallery" aria-labelledby="onco-2001-gallery-title">
              <div className="onco-2001-gallery-heading">
                <div>
                  <span className="onco-2001-eyebrow">A look back</span>
                  <h2 id="onco-2001-gallery-title">Conference memories</h2>
                </div>
                <span>{photos.length} photographs</span>
              </div>

              <div className="onco-2001-rows">
                {galleryRows.map((rowPhotos, rowIndex) => (
                  <div
                    className="onco-2001-lane"
                    aria-label={`ONCO 2001 photo row ${rowIndex + 1}`}
                    key={rowIndex}
                    role="group"
                    tabIndex={0}
                  >
                    <div className={`onco-2001-track onco-2001-track-${rowIndex + 1}`}>
                      {[0, 1].map((copy) => (
                        <div
                          className="onco-2001-track-group"
                          aria-hidden={copy === 1 ? true : undefined}
                          key={copy}
                        >
                          {rowPhotos.map((photo) => (
                            <figure className="onco-2001-photo" key={photo.src}>
                              <Image
                                src={photo.src}
                                alt={copy === 1 ? "" : photo.alt}
                                width={300}
                                height={200}
                                sizes="(max-width: 600px) 145px, 220px"
                              />
                            </figure>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="onco-2001-gallery-note">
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
