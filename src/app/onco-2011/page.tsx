import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2011 Media | PSCO",
  description: "Explore photographs and memories from the ONCO 2011 congress.",
};

const photoNumbers = [
  700, 701, 702, 704, 705, 706, 708, 709, 711, 712, 713, 714, 715, 716, 718,
  720, 721, 722, 723, 724, 727, 729, 730, 731, 733, 734, 735, 736, 738, 740,
  741, 742, 743, 744, 745, 746, 747, 748, 749, 750, 751, 752, 753, 754, 755,
  756, 757, 758, 759, 760, 761, 762, 763, 764, 765, 766, 767, 768, 769, 770,
  771, 772, 773, 774, 775, 776, 777, 778, 779, 782, 783,
];

const photos = photoNumbers.map((number, index) => {
  const file = `DSC_${String(number).padStart(4, "0")}-300x201-1.jpg`;

  return {
    src: `/images/onco-2011/${file}`,
    alt: `ONCO 2011 congress photograph ${index + 1}`,
  };
});

const galleryRows = [0, 1, 2].map((row) =>
  photos.filter((_, index) => index % 3 === row),
);

export default function Onco2011Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2011" />
      <main className="site-main directory-main onco-2011-main">
        <div className="main-inner">
          <div className="directory-page onco-2011-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2011</span>
            </nav>

            <header className="onco-2011-hero">
              <div className="onco-2011-hero-copy">
                <span className="onco-2011-eyebrow">PSCO congress archive</span>
                <h1>ONCO <span>2011</span></h1>
                <p>
                  Revisit the people and moments from the 16th Annual Cancer
                  Conference, held in Karachi in March 2011.
                </p>
              </div>
              <div className="onco-2011-photo-count">
                <strong>{photos.length}</strong>
                <span>archived<br />photographs</span>
              </div>
              <span className="onco-2011-watermark" aria-hidden="true">11</span>
              <div className="onco-2011-hero-footer">
                <span>Knowledge · Connection · Care</span>
                <span>Pakistan Society of Clinical Oncology</span>
              </div>
            </header>

            <section
              className="onco-2011-gallery"
              aria-labelledby="onco-2011-gallery-title"
            >
              <div className="onco-2011-gallery-heading">
                <div>
                  <span className="onco-2011-eyebrow">The conference in pictures</span>
                  <h2 id="onco-2011-gallery-title">ONCO 2011 memories</h2>
                </div>
                <p>Three rows · {photos.length} photographs</p>
              </div>

              <div className="onco-2011-rows">
                {galleryRows.map((rowPhotos, rowIndex) => (
                  <div
                    className="onco-2011-lane"
                    aria-label={`ONCO 2011 photo row ${rowIndex + 1}`}
                    key={rowIndex}
                    role="group"
                    tabIndex={0}
                  >
                    <div className={`onco-2011-track onco-2011-track-${rowIndex + 1}`}>
                      {[0, 1].map((copy) => (
                        <div
                          className="onco-2011-track-group"
                          aria-hidden={copy === 1 ? true : undefined}
                          key={copy}
                        >
                          {rowPhotos.map((photo) => (
                            <figure className="onco-2011-photo" key={photo.src}>
                              <Image
                                src={photo.src}
                                alt={copy === 1 ? "" : photo.alt}
                                width={300}
                                height={201}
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
              <p className="onco-2011-gallery-note">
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
