import type { Metadata } from "next";
import Link from "next/link";
import { OncoMediaAlbum } from "@/components/OncoMediaAlbum";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { onco2025MediaImages } from "@/data/onco2025Media";

export const metadata: Metadata = {
  title: "ONCO 2025 Media | PSCO",
  description:
    "Browse moments from ONCO 2025, the 26th Annual Cancer Congress hosted by the Pakistan Society of Clinical Oncology.",
};

const photosPerDay = Math.ceil(onco2025MediaImages.length / 3);
const dayAlbums = Array.from({ length: 3 }, (_, index) => ({
  title: `Day ${index + 1}`,
  images: onco2025MediaImages.slice(index * photosPerDay, (index + 1) * photosPerDay),
}));

export default function Onco2025MediaPage() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2025 Media" />
      <main className="site-main directory-main onco-media-main">
        <div className="main-inner">
          <div className="directory-page onco-media-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2025 Media</span>
            </nav>

            <header className="onco-media-hero">
              <div>
                <span className="onco-media-kicker">PSCO congress archive</span>
                <h1>ONCO <span>2025</span> Media</h1>
                <p>
                  A gallery of moments, people and conversations from the 26th
                  Annual Cancer Congress.
                </p>
              </div>
              <div className="onco-media-count" aria-label={`${onco2025MediaImages.length} photos`}>
                <strong>{onco2025MediaImages.length}</strong>
                <span>congress<br />moments</span>
              </div>
              <span className="onco-media-watermark" aria-hidden="true">ONCO<br />25</span>
            </header>

            <section className="onco-media-video" aria-labelledby="onco-media-video-title">
              <div className="onco-media-gallery-heading">
                <div>
                  <span className="onco-media-kicker">Watch the highlights</span>
                  <h2 id="onco-media-video-title">ONCO 2025 video</h2>
                </div>
                <p>Play the congress video, then browse each day’s photo album.</p>
              </div>
              <video
                className="onco-media-video-player"
                controls
                playsInline
                preload="metadata"
                poster={onco2025MediaImages[0]?.src}
              >
                <source src="/videos/C0078.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
            </section>

            {dayAlbums.map((album, index) => (
              <OncoMediaAlbum day={index + 1} images={album.images} key={album.title} />
            ))}
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
