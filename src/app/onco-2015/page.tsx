import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2015 Media | PSCO",
  description: "Browse photographs and memories from the ONCO 2015 congress.",
};

const photoFiles = `
IMG_3086-300x200-1-150x150-1.jpg
IMG_3087-300x200-1-150x150-1.jpg
IMG_3092-300x200-1-150x150-1.jpg
IMG_3093-300x200-1-150x150-1.jpg
IMG_3095-300x200-1.jpg
IMG_3096-300x200-1.jpg
IMG_3102-300x200-1.jpg
IMG_3103-300x200-1.jpg
IMG_3108-300x200-1.jpg
IMG_3109-300x200-1.jpg
IMG_3110-300x200-1.jpg
IMG_3111-300x200-1.jpg
IMG_3113-300x200-1.jpg
IMG_3118-300x200-1.jpg
IMG_3119-300x200-1.jpg
IMG_3123-300x200-1.jpg
IMG_3124-300x200-1.jpg
IMG_3125-300x200-1.jpg
IMG_3133-300x200-1.jpg
IMG_3137-300x200-1.jpg
IMG_3138-300x200-1.jpg
IMG_3139-300x200-1.jpg
IMG_3141-300x200-1.jpg
IMG_3142-300x200-1.jpg
IMG_3143-300x200-1.jpg
IMG_3144-300x200-1.jpg
IMG_3145-300x200-1.jpg
IMG_3149-200x300-1-150x150-1.jpg
IMG_3152-300x200-1.jpg
IMG_3156-300x200-1.jpg
IMG_3158-300x200-1.jpg
IMG_3159-300x200-1.jpg
IMG_3163-300x200-1.jpg
IMG_3164-300x200-1.jpg
IMG_3167-300x200-1.jpg
IMG_3171-300x200-1.jpg
IMG_3175-300x200-1.jpg
IMG_3176-300x200-1.jpg
IMG_3177-300x200-1.jpg
IMG_3179-300x200-1.jpg
IMG_3180-300x200-1.jpg
IMG_3181-300x200-1.jpg
IMG_3182-300x200-1-150x150-1.jpg
IMG_3183-300x200-1.jpg
IMG_3185-300x200-1-150x150-1.jpg
IMG_3192-300x200-1.jpg
IMG_3193-300x200-1-150x150-1.jpg
IMG_3196-300x200-1.jpg
IMG_3197-300x200-1.jpg
IMG_3199-300x200-1.jpg
IMG_3200-300x200-1.jpg
IMG_3201-300x200-1.jpg
IMG_3210-300x200-1.jpg
IMG_3211-300x200-1.jpg
IMG_3213-300x200-1.jpg
`.trim().split(/\s+/);

const photos = photoFiles.map((file, index) => ({
  src: `/images/onco-2015/${file}`,
  alt: `ONCO 2015 congress photograph ${index + 1}`,
}));

const galleryRows = [0, 1, 2].map((row) =>
  photos.filter((_, index) => index % 3 === row),
);

export default function Onco2015Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2015" />
      <main className="site-main directory-main onco-2015-main">
        <div className="main-inner">
          <div className="directory-page onco-2015-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2015</span>
            </nav>

            <header className="onco-2015-hero">
              <div className="onco-2015-hero-copy">
                <span className="onco-2015-eyebrow">PSCO congress archive</span>
                <h1>ONCO <span>2015</span></h1>
                <p>
                  A look back at the people, conversations and shared moments
                  from ONCO 2015.
                </p>
              </div>
              <div className="onco-2015-photo-count" aria-label={`${photos.length} photographs`}>
                <strong>{photos.length}</strong>
                <span>moments<br />remembered</span>
              </div>
              <span className="onco-2015-watermark" aria-hidden="true">15</span>
              <div className="onco-2015-hero-footer">
                <span>Knowledge · Connection · Care</span>
                <span>Pakistan Society of Clinical Oncology</span>
              </div>
            </header>

            <section
              className="onco-2015-gallery"
              aria-labelledby="onco-2015-gallery-title"
            >
              <div className="onco-2015-gallery-heading">
                <div>
                  <span className="onco-2015-eyebrow">The congress in pictures</span>
                  <h2 id="onco-2015-gallery-title">ONCO 2015 memories</h2>
                </div>
                <p>Three rows · {photos.length} photographs</p>
              </div>

              <div className="onco-2015-rows">
                {galleryRows.map((rowPhotos, rowIndex) => (
                  <div
                    className="onco-2015-lane"
                    aria-label={`ONCO 2015 photo row ${rowIndex + 1}`}
                    key={rowIndex}
                    role="group"
                    tabIndex={0}
                  >
                    <div className={`onco-2015-track onco-2015-track-${rowIndex + 1}`}>
                      {[0, 1].map((copy) => (
                        <div
                          className="onco-2015-track-group"
                          aria-hidden={copy === 1 ? true : undefined}
                          key={copy}
                        >
                          {rowPhotos.map((photo) => (
                            <figure className="onco-2015-photo" key={photo.src}>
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
              <p className="onco-2015-gallery-note">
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
