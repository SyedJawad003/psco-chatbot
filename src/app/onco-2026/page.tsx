import type { Metadata } from "next";
import Link from "next/link";
import { OncoCommitteeCarousel } from "@/components/OncoCommitteeCarousel";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ONCO 2026 | PSCO",
  description:
    "Explore ONCO 2026, the 27th Annual Cancer Congress by PSCO: committees, industry participation, sponsorship and timeline.",
};

const committees = [
  {
    title: "Organizing Committee",
    names: [
      "Dr. Muhammad Ali Memon",
      "Dr. Abdul Mateen",
      "Dr. Ahsan Mahmood",
      "Dr. Amin Abbasi",
      "Dr. Asif Masood",
      "Dr. Feroz Khan Achakzai",
      "Dr. Irfan Haider",
      "Dr. Nasir Ali",
      "Dr. Shahid Rasool",
    ],
  },
  {
    title: "Scientific Committee",
    names: [
      "Dr. Arif Jamshed",
      "Dr. Asghar H. Asghar",
      "Dr. Azhar Rashid",
      "Dr. Humera Mehmood",
      "Dr. Mohammad Faheem",
      "Dr. Ehsan Ur Rehman",
      "Dr. Rab Nawaz Maken",
      "Dr. Salman Arif",
      "Dr. Waqas Ishtiaq Ali",
    ],
  },
];

const womenInOncology = [
  "Dr. Humera Mehmood",
  "Dr. Erum Idrees",
  "Dr. Fatima Shaukat",
  "Dr. Maria Tariq",
  "Dr. Qurat Ul Ain Badar",
  "Dr. Qurat Ul Ainn Hashmi",
  "Dr. Raheela Mahmood",
  "Dr. Sadia Rizvi",
  "Dr. Sana Sadiq",
  "Dr. Tabinda Sadaf",
  "Dr. Zainab Rafat",
];

const procedures = [
  {
    title: "Timely Compliance with Deadlines",
    content: "All vendors must strictly adhere to specified deadlines. The ONCO26 Secretariat will not accommodate late submissions or entries.",
  },
  {
    title: "Speaker Sponsorship Requirements",
    content: "A sponsored speaker must be a subject specialist or expert and must not be a company employee. Submit the speaker's profile, talk title and preferences within the designated timeframe. All talks undergo content review to ensure they remain strictly scientific.",
  },
  {
    title: "Faculty Selection",
    content: "Vendors must select preferred delegates or participants from the National Faculty or International Faculty. Late selections may risk cancellation.",
  },
  {
    title: "Sponsorship for Residents and Medical Officers",
    content: "Vendors sponsoring residents or medical officers must notify the ONCO-26 Secretariat in advance within the specified dates.",
  },
  {
    title: "Engagement During Scientific Sessions",
    content: "Vendors should not conduct activities or engage delegates during scientific sessions. Engagement is permitted during breaks or after sessions.",
  },
  {
    title: "Mandatory Registration",
    content: "All vendor participants must register in advance. Registration is complimentary but mandatory.",
  },
  {
    title: "Meal Coupons",
    content: "Lunch and tea coupons will be distributed to registered vendors. Vendors must collect coupons for registered team members in advance. Entry to meal areas will not be permitted without coupons.",
  },
  {
    title: "Stall Space Allocation",
    content: "Stalls are allocated on a first-come, first-served basis. Priority is given to vendors contributing higher cumulative amounts within their category. Vendors who do not meet the required amount for a higher category may be moved to the next lower category. The final decision rests with the PSCO Secretariat.",
  },
  {
    title: "Conference Venue Room Allocation",
    content: "Platinum: maximum 8 rooms. Gold Plus: maximum 6 rooms. Gold: maximum 4 rooms. Silver: maximum 2 rooms. Bronze: maximum 1 room.",
  },
  {
    title: "Maximum People Allowed on a Stall",
    content: "Platinum: 6 people. Gold Plus: 5 people. Gold: 4 people. Silver: 3 people. Bronze: 2 people.",
  },
];

const packages = [
  {
    name: "Platinum",
    contribution: "PKR 7.5 million + taxes",
    stall: "~20 × 20 ft",
    staff: "4",
    rooms: "8",
    capacity: "6",
    benefits: [
      "Premium exhibit space (~20 × 20 ft)",
      "Platinum sponsor logo on sponsors' acknowledgment wall",
      "Complimentary registration for 4 staff members",
      "Lunch and tea coupons",
      "1 Executive Room at Karachi Marriott for 2 nights",
      "2 Standard Rooms for 2 nights",
      "Invited speakers allowed",
    ],
  },
  {
    name: "Gold Plus",
    contribution: "PKR 5.5 million + taxes",
    stall: "~20 × 12 ft",
    staff: "3",
    rooms: "6",
    capacity: "5",
    benefits: [
      "Exhibit stall (~20 × 12 ft)",
      "Gold Plus logo placement",
      "3 complimentary registrations",
      "Lunch and tea coupons",
      "1 Executive Room for 2 nights",
      "1 Standard Room for 2 nights",
      "Invited speakers allowed",
    ],
  },
  {
    name: "Gold",
    contribution: "PKR 4.5 million + taxes",
    stall: "~16 × 12 ft",
    staff: "2",
    rooms: "4",
    capacity: "4",
    benefits: [
      "Exhibit stall (~16 × 12 ft)",
      "Gold sponsor logo placement",
      "2 complimentary registrations",
      "Lunch coupons",
      "1 Standard Room for 2 nights",
      "Invited speakers not allowed",
    ],
  },
  {
    name: "Silver",
    contribution: "PKR 3 million + taxes",
    stall: "~10 × 10 ft",
    staff: "1",
    rooms: "2",
    capacity: "3",
    benefits: [
      "Exhibit stall (~10 × 10 ft)",
      "Silver sponsor logo placement",
      "1 complimentary registration",
      "Lunch coupon",
      "Invited speakers not allowed",
    ],
  },
  {
    name: "Bronze",
    contribution: "PKR 2 million + taxes",
    stall: "~8 × 10 ft",
    staff: "1",
    rooms: "1",
    capacity: "2",
    benefits: [
      "Exhibit stall (~8 × 10 ft)",
      "Bronze sponsor logo placement",
      "1 complimentary registration",
      "Lunch coupon",
      "Invited speakers not allowed",
    ],
  },
];

const timeline = [
  { title: "1st Call for Abstracts", date: "1 Aug" },
  { title: "2nd Call for Abstracts", date: "16 Aug" },
  { title: "Abstract Submission Guidelines", date: "22 Aug" },
  { title: "Final Call for Abstracts", date: "16 Sep" },
];

export default function Onco2026Page() {
  return (
    <>
      <SiteHeader activeLabel="ONCO 2026" />
      <main className="site-main directory-main onco-page">
        <div className="main-inner">
          <div className="directory-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>ONCO</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ONCO 2026</span>
            </nav>

            <header className="onco-hero">
              <div className="onco-hero-content">
                <span className="onco-kicker">Pakistan Society of Clinical Oncology presents</span>
                <h1>ONCO <span>2026</span></h1>
                <p>27th Annual Cancer Congress</p>
                <div className="onco-hero-meta">
                  <span>23–25 January 2026</span>
                  <span>Karachi Marriott</span>
                </div>
              </div>
              <div className="onco-hero-mark" aria-hidden="true">ONCO<br />26</div>
            </header>

            <OncoCommitteeCarousel
              committees={committees}
              womenInOncology={womenInOncology}
            />
          </div>
        </div>

        <section className="onco-sop-section" aria-labelledby="onco-sop-title">
          <div className="onco-section-inner">
            <span className="onco-kicker">For industry partners</span>
            <h2 id="onco-sop-title">Standard Operating Procedures</h2>
            <p className="onco-section-lede">
              Industry Participation · ONCO 2026 – 27th Annual Cancer Congress · Marriott Karachi
            </p>
            <div className="onco-accordion-list">
              {procedures.map((procedure, index) => (
                <details className="onco-accordion" key={procedure.title}>
                  <summary>
                    <span className="onco-accordion-number">{String(index + 1).padStart(2, "0")}</span>
                    <span>{procedure.title}</span>
                    <span className="onco-accordion-icon" aria-hidden="true" />
                  </summary>
                  <p>{procedure.content}</p>
                </details>
              ))}
              <details className="onco-accordion">
                <summary>
                  <span className="onco-accordion-number">11</span>
                  <span>Win-Win Situation</span>
                  <span className="onco-accordion-icon" aria-hidden="true" />
                </summary>
                <p>
                  These SOPs are intended to make ONCO-26 more professional,
                  presentable and academically rich. Industry participation is
                  vital to the conference. Vendors are invited to provide
                  suggestions, and a WhatsApp group will be developed for
                  coordination with the ONCO-26 Event Manager and Hotel Admin.
                  Each vendor must provide a focal person.
                </p>
              </details>
            </div>
          </div>
        </section>

        <div className="main-inner">
          <div className="directory-page onco-content-page">
            <section className="onco-packages" aria-labelledby="onco-packages-title">
              <div className="onco-heading-row">
                <div>
                  <span className="onco-kicker">Partner with the congress</span>
                  <h2 id="onco-packages-title">Sponsorship Packages</h2>
                </div>
                <span className="onco-heading-year">ONCO 2026</span>
              </div>
              <div className="onco-package-table-wrap">
                <table className="onco-package-table">
                  <thead>
                    <tr>
                      <th scope="col">Package</th>
                      <th scope="col">Contribution</th>
                      <th scope="col">Stall</th>
                      <th scope="col">Staff</th>
                      <th scope="col">Rooms</th>
                      <th scope="col">Stall capacity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {packages.map((sponsorPackage) => (
                      <tr key={sponsorPackage.name}>
                        <th scope="row">{sponsorPackage.name}</th>
                        <td>{sponsorPackage.contribution}</td>
                        <td>{sponsorPackage.stall}</td>
                        <td>{sponsorPackage.staff}</td>
                        <td>{sponsorPackage.rooms}</td>
                        <td>{sponsorPackage.capacity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="onco-package-grid">
                {packages.map((sponsorPackage) => (
                  <article className="onco-package-card" key={sponsorPackage.name}>
                    <div className="onco-package-heading">
                      <span>{sponsorPackage.name}</span>
                      <span>{sponsorPackage.contribution}</span>
                    </div>
                    <ul>
                      {sponsorPackage.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
                    </ul>
                  </article>
                ))}
                <article className="onco-one-item-card">
                  <h3>One Item Sponsorship</h3>
                  <p>Contribution: estimated cost provided in the next slide.</p>
                  <p>Includes logo placement on the sponsors’ acknowledgment wall.</p>
                </article>
              </div>
            </section>

            <section className="onco-timeline" aria-labelledby="onco-timeline-title">
              <div className="onco-heading-row">
                <div>
                  <span className="onco-kicker">Plan your submission</span>
                  <h2 id="onco-timeline-title">ONCO 2026 Timeline</h2>
                </div>
                <a className="onco-guidelines-link" href="mailto:onco@psco.com.pk?subject=ONCO%202026%20Abstract%20Guidelines">
                  Request guidelines <span aria-hidden="true">↗</span>
                </a>
              </div>
              <ol className="onco-timeline-list">
                {timeline.map((item, index) => (
                  <li key={item.title}>
                    <span className="onco-timeline-dot" aria-hidden="true" />
                    <span className="onco-timeline-date">{item.date}</span>
                    <span className="onco-timeline-title">{item.title}</span>
                    {index === 2 && <span className="onco-timeline-note">Guidelines available from the Secretariat</span>}
                  </li>
                ))}
              </ol>
            </section>

            <aside className="onco-contact-strip">
              <div>
                <span className="onco-kicker">Questions about ONCO 2026?</span>
                <h2>Get in touch with the Secretariat</h2>
              </div>
              <a href="mailto:onco@psco.com.pk">onco@psco.com.pk <span aria-hidden="true">↗</span></a>
            </aside>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
