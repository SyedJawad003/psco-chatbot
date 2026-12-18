import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact | PSCO",
  description:
    "Contact the Pakistan Society of Clinical Oncology by phone or email, or find PSCO's Islamabad and Karachi office details.",
};

const contactMethods = [
  {
    number: "01",
    label: "Visit us",
    title: "Islamabad contact",
    detail: "NORI Hospital G-8/3 Hanna Road, Islamabad",
    href: "https://maps.google.com/?q=NORI+Hospital+G-8%2F3+Hanna+Road+Islamabad",
    action: "Get directions",
  },
  {
    number: "02",
    label: "Call us",
    title: "+92 51 9260611",
    detail: "Reach the PSCO contact team in Islamabad.",
    href: "tel:+92519260611",
    action: "Call PSCO",
  },
  {
    number: "03",
    label: "Email us",
    title: "info@psco.com.pk",
    detail: "Send a message to the PSCO team.",
    href: "mailto:info@psco.com.pk",
    action: "Write an email",
  },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader activeLabel="Contact" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page contact-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Contact</span>
            </nav>

            <header className="directory-hero contact-hero">
              <span className="directory-kicker">Pakistan Society of Clinical Oncology</span>
              <h1>Let’s connect.</h1>
              <p>
                Whether you are a clinician, member, partner or visitor, the
                PSCO team is here to help you find the right way forward.
              </p>
              <div className="directory-hero-foot">
                <span>Questions · membership · collaboration</span>
                <span className="directory-hero-mark" aria-hidden="true">PSCO / CONTACT</span>
              </div>
            </header>

            <section className="contact-section" aria-labelledby="contact-heading">
              <div className="contact-section-heading">
                <span className="directory-kicker">Get in touch</span>
                <h2 id="contact-heading">We’re here to assist you.</h2>
                <p>Reach out using the contact information below.</p>
              </div>

              <div className="contact-layout">
                <div className="contact-methods">
                  {contactMethods.map((method) => (
                    <article className="contact-method-card" key={method.number}>
                      <span className="contact-method-number">{method.number}</span>
                      <div>
                        <span className="contact-method-label">{method.label}</span>
                        <h3>{method.title}</h3>
                        <p>{method.detail}</p>
                        <a
                          href={method.href}
                          rel={method.href.startsWith("https://") ? "noreferrer" : undefined}
                          target={method.href.startsWith("https://") ? "_blank" : undefined}
                        >
                          {method.action} <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                <aside className="contact-location-panel" aria-label="PSCO Islamabad contact location">
                  <div className="contact-location-art" aria-hidden="true">
                    <span className="contact-map-road contact-map-road-one" />
                    <span className="contact-map-road contact-map-road-two" />
                    <span className="contact-map-road contact-map-road-three" />
                    <span className="contact-map-block contact-map-block-one" />
                    <span className="contact-map-block contact-map-block-two" />
                    <span className="contact-map-block contact-map-block-three" />
                    <span className="contact-map-pin"><span /></span>
                    <span className="contact-map-label">ISLAMABAD</span>
                  </div>
                  <div className="contact-location-caption">
                    <div>
                      <span className="directory-kicker">Find us</span>
                      <h3>NORI Hospital</h3>
                      <p>G-8/3 Hanna Road, Islamabad</p>
                    </div>
                    <a
                      href={contactMethods[0].href}
                      rel="noreferrer"
                      target="_blank"
                      aria-label="Open directions to NORI Hospital in Islamabad"
                    >
                      Directions <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </aside>
              </div>

              <article className="contact-head-office">
                <div className="contact-office-mark" aria-hidden="true">PSCO</div>
                <div>
                  <span className="directory-kicker">National head office</span>
                  <h3>Pakistan Society of Clinical Oncology</h3>
                  <p>KIRAN Hospital, Gulzar e Hijri, Scheme 33, Karachi.</p>
                </div>
                <div className="contact-office-links">
                  <a href="tel:+923314682979">+92 331 4682979</a>
                  <a href="tel:+922199261614">+92 21 99261614</a>
                </div>
              </article>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
