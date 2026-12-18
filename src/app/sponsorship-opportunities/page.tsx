import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2027 Sponsorship Opportunities | PSCO",
  description:
    "Explore ONCO 2027 sponsorship packages, contributions and benefits for industry partners.",
};

const sponsorshipPackages = [
  {
    title: "Platinum Sponsor",
    level: "01 / PLATINUM PARTNER",
    contribution: "PKR 9.5 million + tax",
    benefits: [
      "One complimentary Platinum Suite",
      "Allocation of the highest number of rooms at the venue",
      "Platinum Sponsor logo placement on the sponsors’ acknowledgment wall",
      "10 pharma registrations",
    ],
    sponsorCosts:
      "Fabrication of the Platinum Suite and payment for allocated hotel rooms.",
  },
  {
    title: "Gold Sponsor",
    level: "02 / GOLD PARTNER",
    contribution: "PKR 8 million + tax",
    benefits: [
      "One complimentary Gold Suite",
      "Allocation of the second-highest number of rooms at the venue",
      "Gold Sponsor logo placement on the sponsors’ acknowledgment wall",
      "8 pharma registrations",
    ],
    sponsorCosts:
      "Fabrication of the Gold Suite and payment for allocated hotel rooms.",
  },
  {
    title: "Silver Sponsor",
    level: "03 / SILVER PARTNER",
    contribution: "PKR 7 million + tax",
    benefits: [
      "One complimentary Silver Suite",
      "Allocation of the third-highest number of rooms at the venue",
      "Silver Sponsor logo placement on the sponsors’ acknowledgment wall",
      "6 pharma registrations",
    ],
    sponsorCosts:
      "Fabrication of the Silver Suite and payment for allocated hotel rooms.",
  },
  {
    title: "Bronze Sponsor",
    level: "04 / BRONZE PARTNER",
    contribution: "PKR 6 million + tax",
    benefits: [
      "One complimentary Bronze Suite",
      "Allocation of the fourth-highest number of rooms at the venue",
      "4 pharma registrations",
    ],
    sponsorCosts:
      "Fabrication of the Bronze Suite and payment for allocated hotel rooms.",
  },
];

const additionalSponsorships = [
  {
    title: "Hospitality Suite",
    contribution: "PKR 3 million + tax",
    details: ["Includes 3 complimentary pharma registrations."],
  },
  {
    title: "Deluxe Stall",
    contribution: "PKR 2.5 million + tax",
    details: ["Includes 3 complimentary pharma registrations."],
  },
  {
    title: "Standard Stall",
    contribution: "PKR 2 million + tax",
    details: ["Includes 3 complimentary pharma registrations."],
  },
  {
    title: "Registration Desk",
    contribution: "PKR 3 million + tax",
    details: [
      "Includes space for the registration desk and brand/logo display on the bags. Logo size and placement on bags and badges are subject to approval by the organizing committee.",
      "The sponsor covers registration arrangements, including bags, badges and fabrication of the registration desk.",
    ],
  },
  {
    title: "Inaugural Dinner",
    contribution: "PKR 1.5 million + tax",
    details: [
      "The sponsor pays this amount to the PSCO account and bears all dinner expenses, including food.",
      "The organizing committee decides the menu and number of attendees. Sponsor branding is allowed in the banquet premises.",
    ],
  },
  {
    title: "Lunches During the Conference",
    contribution: "As per actual",
    details: [
      "The organizing committee decides the menu and number of attendees. The sponsor bears the food cost and may display branding in the banquet premises.",
    ],
  },
  {
    title: "Tea During the Conference",
    contribution: "As per actual",
    details: [
      "The organizing committee decides the menu and number of attendees. The sponsor bears the tea cost.",
    ],
  },
  {
    title: "Audio Visuals",
    contribution: "PKR 4 million + tax",
    details: [
      "The contribution covers audio-visual arrangements. Includes preview-room space, one complimentary standard stall, and brand/logo display on screens between presentations or during breaks.",
      "The sponsor covers fabrication of the preview room.",
    ],
  },
  {
    title: "Gala Dinner",
    contribution: "PKR 2 million + tax",
    details: [
      "The sponsor pays this amount to the PSCO account and bears all dinner expenses, including food.",
      "The organizing committee decides the menu and number of attendees. Sponsor branding is allowed in the banquet premises.",
    ],
  },
  {
    title: "Scientific Sessions",
    contribution: "PKR 3 million + tax",
    details: [
      "The sponsor pays this amount to the PSCO account and handles all other arrangements for the session.",
    ],
  },
  {
    title: "Printing",
    contribution: "PKR 1 million + tax",
    details: [
      "The sponsor pays this amount to the PSCO account and bears all printing costs.",
    ],
  },
  {
    title: "Transport",
    contribution: "PKR 1 million + tax",
    details: [
      "The organizing committee provides space for a transport desk. The sponsor arranges transportation as required by the committee and bears the cost.",
    ],
  },
  {
    title: "Shields",
    contribution: "PKR 1 million + tax",
    details: [
      "The sponsor pays this amount to the PSCO account. The organizing committee decides the designs and quantity, and the sponsor bears the cost of the shields.",
    ],
  },
];

const registrationFees = [
  { category: "Consultants / GPs", fee: "PKR 20,000" },
  {
    category: "PGs / Residents",
    fee: "PKR 10,000",
    note: "A letter of PGship from the concerned HOD is required.",
  },
  { category: "Foreign delegates", fee: "USD 250" },
  {
    category: "Accompanying person",
    fee: "PKR 10,000",
    note: "No bag; meals only.",
  },
  {
    category: "Pharma delegates",
    fee: "PKR 10,000",
    note: "No bag; meals only.",
  },
];

export default function SponsorshipOpportunitiesPage() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2027" />
      <main className="site-main directory-main sponsorship-opportunities-main">
        <div className="main-inner">
          <div className="directory-page sponsorship-opportunities-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/onco-2027">ONCO 2027</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Sponsorship Opportunities</span>
            </nav>

            <header className="sponsorship-opportunities-hero">
              <span className="sponsorship-opportunities-eyebrow">Partner with PSCO</span>
              <h1>Sponsorship<br /><span>Opportunities</span></h1>
              <p>
                Be part of ONCO 2027, the 28th Annual Cancer Congress, and
                support oncology education and collaboration in Lahore.
              </p>
              <div className="sponsorship-opportunities-hero-footer">
                <span>29–31 January 2027 · Pearl Continental Hotel, Lahore</span>
                <span>Four sponsorship tiers + 13 additional opportunities</span>
              </div>
            </header>

            <section className="sponsorship-package-section" aria-labelledby="sponsorship-packages-title">
              <div className="sponsorship-package-heading">
                <div>
                  <span className="sponsorship-opportunities-eyebrow">Choose your partnership</span>
                  <h2 id="sponsorship-packages-title">Sponsorship Packages ONCO 2027</h2>
                </div>
                <a
                  className="sponsorship-pdf-button"
                  href="/documents/ONCO-2027-Sponsorship-Packages.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Download PDF <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="sponsorship-package-grid">
                {sponsorshipPackages.map((sponsor, index) => (
                  <article
                    className={`sponsorship-package-card sponsorship-package-${index + 1}`}
                    key={sponsor.title}
                  >
                    <header>
                      <span>{sponsor.level}</span>
                      <h3>{sponsor.title}</h3>
                    </header>
                    <p className="sponsorship-contribution">
                      <strong>Contribution:</strong> {sponsor.contribution}
                    </p>
                    <h4>Package includes:</h4>
                    <ul>
                      {sponsor.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
                    </ul>
                    <h4>Sponsor-borne costs:</h4>
                    <p className="sponsorship-contribution">{sponsor.sponsorCosts}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="sponsorship-package-section" aria-labelledby="additional-sponsorship-title">
              <div className="sponsorship-package-heading">
                <div>
                  <span className="sponsorship-opportunities-eyebrow">More ways to participate</span>
                  <h2 id="additional-sponsorship-title">Additional Sponsorship Opportunities</h2>
                </div>
              </div>
              <div className="sponsorship-package-grid">
                {additionalSponsorships.map((sponsorship, index) => (
                  <article
                    className={`sponsorship-package-card sponsorship-package-${index + 1}`}
                    key={sponsorship.title}
                  >
                    <header>
                      <span>{String(index + 5).padStart(2, "0")} / ADDITIONAL OPPORTUNITY</span>
                      <h3>{sponsorship.title}</h3>
                    </header>
                    <p className="sponsorship-contribution">
                      <strong>Contribution:</strong> {sponsorship.contribution}
                    </p>
                    <ul>
                      {sponsorship.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="sponsorship-package-section" aria-labelledby="registration-fees-title">
              <div className="sponsorship-package-heading">
                <div>
                  <span className="sponsorship-opportunities-eyebrow">ONCO 2027</span>
                  <h2 id="registration-fees-title">Registration Fees</h2>
                </div>
              </div>
              <div className="sponsorship-package-grid">
                {registrationFees.map((registration, index) => (
                  <article
                    className={`sponsorship-package-card sponsorship-package-${index + 1}`}
                    key={registration.category}
                  >
                    <header>
                      <span>{String(index + 1).padStart(2, "0")} / REGISTRATION</span>
                      <h3>{registration.category}</h3>
                    </header>
                    <p className="sponsorship-contribution">
                      <strong>Fee:</strong> {registration.fee}
                    </p>
                    {registration.note && <p className="sponsorship-contribution">{registration.note}</p>}
                  </article>
                ))}
              </div>
            </section>

            <div className="sponsorship-opportunities-back-link">
              <Link href="/onco-2027">← Return to ONCO 2027</Link>
            </div>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
