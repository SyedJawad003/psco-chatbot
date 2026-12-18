import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2023 Venue | PSCO",
  description:
    "Find the ONCO congress venue and nearby hotel information in Lahore.",
};

const hotels = [
  {
    name: "Luxus Grand Hotel",
    rating: "5-star hotel",
    address: "4 Egerton Rd, Garhi Shahu, Lahore",
    phone: "0320 1999955",
    tel: "+923201999955",
  },
  {
    name: "Avari Hotel Lahore",
    rating: "5-star hotel",
    address: "87 Mall Rd, Garhi Shahu, Lahore",
    phone: "(042) 36366366",
    tel: "+924236366366",
  },
  {
    name: "Faletti’s Hotel",
    rating: "4-star hotel",
    address: "24 Egerton Rd, Garhi Shahu, Lahore",
    phone: "(042) 111 444 333",
    tel: "+9242111444333",
  },
  {
    name: "Hospitality Inn Lahore",
    rating: "4-star hotel",
    address: "25 Egerton Rd, Garhi Shahu, Lahore",
    phone: "(042) 36310077",
    tel: "+924236310077",
  },
  {
    name: "Lahore Continental Hotel",
    rating: "3-star hotel",
    address:
      "Commercial Area Cavalry Ground, 70/71 Main Boulevard, near Jinnah flyover, Cavalry Ground, Lahore",
    phone: "(042) 36670618",
    tel: "+924236670618",
  },
];

export default function VenuePage() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2023" />
      <main className="site-main directory-main onco-venue-main">
        <div className="main-inner">
          <div className="directory-page onco-venue-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/onco-2023">ONCO 2023</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Venue</span>
            </nav>

            <header className="onco-venue-hero">
              <div>
                <span className="onco-venue-eyebrow">ONCO 2023 · Lahore, Pakistan</span>
                <h1>A place to meet,<br />learn and connect.</h1>
                <p>
                  Plan your stay for the congress with venue information and
                  nearby hotel options in Lahore.
                </p>
              </div>
              <span className="onco-venue-hero-mark" aria-hidden="true">ONCO<br /><span>VENUE</span></span>
              <div className="onco-venue-hero-footer">
                <span>24th Annual Cancer Congress</span>
                <span>Venue &amp; accommodation guide</span>
              </div>
            </header>

            <section className="onco-venue-feature" aria-labelledby="onco-venue-title">
              <div className="onco-venue-poster-wrap">
                <Image
                  className="onco-venue-poster"
                  src="/images/onco-venue/onco-2020-venue-poster.png"
                  alt="PSCO 24th Annual Cancer Congress ONCO 2020 poster, showing Nishat Hotel, Johar Town, Lahore"
                  width={768}
                  height={1087}
                  sizes="(max-width: 700px) 90vw, (max-width: 1000px) 40vw, 360px"
                  priority
                />
                <span className="onco-venue-poster-label">Congress poster</span>
              </div>
              <div className="onco-venue-feature-copy">
                <span className="onco-venue-eyebrow">The congress venue</span>
                <h2 id="onco-venue-title">The Nishat Hotel</h2>
                <p className="onco-venue-location">
                  Johar Town, Lahore
                </p>
                <p>
                  The ONCO congress poster features Nishat Hotel, Johar Town,
                  Lahore as the event venue.
                </p>
                <div className="onco-venue-detail">
                  <span>Address</span>
                  <strong>
                    Adjacent to Emporium Mall, Main Abdul Haque Rd, Commercial
                    Area Phase 2, Johar Town, Lahore
                  </strong>
                </div>
                <div className="onco-venue-detail">
                  <span>Hotel category</span>
                  <strong>5-star hotel</strong>
                </div>
                <a className="onco-venue-phone" href="tel:+9242111646835">
                  <span aria-hidden="true">☎</span> (042) 111 646 835
                </a>
              </div>
            </section>

            <section className="onco-venue-hotels" aria-labelledby="onco-venue-hotels-title">
              <div className="onco-venue-hotels-heading">
                <div>
                  <span className="onco-venue-eyebrow">Stay nearby</span>
                  <h2 id="onco-venue-hotels-title">Other hotels in Lahore</h2>
                </div>
                <p>Hotel details and contact numbers for your visit.</p>
              </div>
              <div className="onco-venue-hotel-grid">
                {hotels.map((hotel, index) => (
                  <article className="onco-venue-hotel-card" key={hotel.name}>
                    <div className="onco-venue-hotel-topline">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span aria-hidden="true">✦</span>
                    </div>
                    <h3>{hotel.name}</h3>
                    <p className="onco-venue-hotel-rating">
                      <span aria-hidden="true">★</span> {hotel.rating}
                    </p>
                    <p className="onco-venue-hotel-address">{hotel.address}</p>
                    <a className="onco-venue-hotel-phone" href={`tel:${hotel.tel}`}>
                      <span aria-hidden="true">☎</span> {hotel.phone}
                    </a>
                  </article>
                ))}
              </div>
            </section>

            <div className="onco-venue-back-link">
              <Link href="/onco-2023">← Return to ONCO 2023</Link>
            </div>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
