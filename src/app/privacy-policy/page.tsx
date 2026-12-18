import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy Policy | PSCO",
  description:
    "Learn how the Pakistan Society of Clinical Oncology collects, uses, protects, and shares information through its website and online services.",
};

const policySections = [
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "how-we-use-information", title: "How We Use Your Information" },
  { id: "sharing-information", title: "How We Share Information" },
  { id: "cookies-analytics", title: "Cookies and Website Analytics" },
  { id: "third-party-services", title: "Third-Party Websites and Services" },
  { id: "storage-retention", title: "Data Storage and Retention" },
  { id: "data-security", title: "Data Security" },
  { id: "privacy-rights", title: "Your Privacy Rights and Choices" },
  { id: "childrens-privacy", title: "Children's Privacy" },
  { id: "international-processing", title: "International Data Processing" },
  { id: "policy-changes", title: "Changes to This Privacy Policy" },
  { id: "contact", title: "Contact Us" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader activeLabel="Privacy Policy" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page privacy-policy-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Privacy Policy</span>
            </nav>

            <header className="directory-hero privacy-policy-hero">
              <span className="directory-kicker">Pakistan Society of Clinical Oncology</span>
              <h1>Privacy Policy</h1>
              <p>
                How PSCO handles information when you visit our website and use
                our online services.
              </p>
              <div className="directory-hero-foot">
                <span>Last updated: November 5, 2026</span>
                <span className="directory-hero-mark" aria-hidden="true">PSCO / PRIVACY</span>
              </div>
            </header>

            <div className="privacy-policy-layout">
              <nav className="privacy-policy-index privacy-policy-card" aria-label="On this page">
                <h2>On this page</h2>
                <ol>
                  {policySections.map((section, index) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>
                        <span aria-hidden="true">{String(index + 2).padStart(2, "0")}</span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <article className="privacy-policy-content">
                <section className="privacy-policy-part" aria-labelledby="introduction">
                  <span className="directory-kicker">01 · Introduction</span>
                  <h2 id="introduction">Your privacy matters to us</h2>
                  <p>
                    The Pakistan Society of Clinical Oncology (PSCO) respects
                    your privacy and is committed to protecting the personal
                    information you provide when visiting our website. This
                    policy explains how PSCO collects, uses, stores, protects,
                    and shares information through our website and related
                    online services where this policy applies.
                  </p>
                  <p>
                    By using our website, you acknowledge that you have had the
                    opportunity to review this policy. Where consent is legally
                    required, we will seek it separately.
                  </p>
                  <p className="privacy-policy-callout">
                    Please do not submit confidential patient information or
                    sensitive medical records through general website forms
                    unless a specific service expressly requests it and
                    provides appropriate safeguards.
                  </p>
                </section>

                <section className="privacy-policy-part" id="information-we-collect">
                  <span className="directory-kicker">02 · Information</span>
                  <h2>Information We Collect</h2>
                  <p>
                    Depending on the features you use, PSCO may collect:
                  </p>
                  <ul>
                    <li>
                      <strong>Personal information:</strong> Details you
                      provide through enquiries, membership applications,
                      event registrations, or other forms, such as your name,
                      email address, telephone number, professional details,
                      and other information requested by the form.
                    </li>
                    <li>
                      <strong>Professional information:</strong> Information
                      relevant to professional membership, educational
                      activities, conferences, research collaboration, or
                      other PSCO programs, where applicable.
                    </li>
                    <li>
                      <strong>Technical information:</strong> Information that
                      may be collected when you visit, such as IP address,
                      browser and device information, pages visited, and
                      general usage information, depending on our hosting
                      configuration and analytics tools in use.
                    </li>
                  </ul>
                </section>

                <section className="privacy-policy-part" id="how-we-use-information">
                  <span className="directory-kicker">03 · Use</span>
                  <h2>How We Use Your Information</h2>
                  <p>Where applicable, PSCO may use information to:</p>
                  <ul>
                    <li>Respond to questions and enquiries.</li>
                    <li>Process and administer membership applications.</li>
                    <li>Manage conference registrations and educational activities.</li>
                    <li>
                      Provide requested information about PSCO programs,
                      events, publications, and initiatives.
                    </li>
                    <li>Communicate important organizational updates.</li>
                    <li>Operate, maintain, and improve our website and online services.</li>
                    <li>
                      Protect the website against misuse, fraud, unauthorized
                      access, and security threats.
                    </li>
                    <li>Comply with applicable legal obligations.</li>
                  </ul>
                  <p>
                    PSCO uses personal information for purposes consistent
                    with the reason it was collected and any applicable
                    consent or legal requirements.
                  </p>
                </section>

                <section className="privacy-policy-part" id="sharing-information">
                  <span className="directory-kicker">04 · Sharing</span>
                  <h2>How We Share Information</h2>
                  <p>PSCO does not sell personal information as a business practice.</p>
                  <p>Information may be shared where necessary with:</p>
                  <ul>
                    <li>
                      <strong>Service providers:</strong> Website hosting,
                      technical support, communication services, and other
                      vendors that help operate our services.
                    </li>
                    <li>
                      <strong>Event and membership platforms:</strong>
                      Third-party platforms used to manage registrations,
                      membership, conferences, or educational activities,
                      where applicable.
                    </li>
                    <li>
                      <strong>Legal and regulatory authorities:</strong> Where
                      disclosure is required by applicable law or a valid
                      legal process.
                    </li>
                    <li>
                      <strong>Authorized representatives:</strong> Individuals
                      or organizations authorized to assist PSCO in delivering
                      its services, where necessary and appropriate.
                    </li>
                  </ul>
                  <p>
                    We limit information sharing to what is reasonably
                    necessary for the relevant purpose, subject to applicable
                    legal requirements.
                  </p>
                </section>

                <section className="privacy-policy-part" id="cookies-analytics">
                  <span className="directory-kicker">05 · Cookies</span>
                  <h2>Cookies and Website Analytics</h2>
                  <p>
                    Our website or its service providers may use cookies or
                    similar technologies to support essential functionality,
                    remember preferences, maintain security, or understand
                    website usage. The technologies used depend on the website
                    configuration and services enabled.
                  </p>
                  <p>
                    If PSCO uses Google Analytics or another analytics service,
                    relevant information about website visits and interactions
                    may be processed by that provider under its applicable
                    privacy terms. You can manage cookies through your browser
                    settings; disabling certain cookies may affect website
                    functionality.
                  </p>
                  <p>
                    If advertising technologies are introduced, this policy
                    will be updated to explain the related cookies, data
                    practices, and available choices. Additional consent may
                    be required by applicable law.
                  </p>
                </section>

                <section className="privacy-policy-part" id="third-party-services">
                  <span className="directory-kicker">06 · External services</span>
                  <h2>Third-Party Websites and Services</h2>
                  <p>
                    Our website may link to external resources and services,
                    including conference and event platforms, journal and
                    publication websites, membership and account portals,
                    mobile applications, and other educational, research, and
                    professional resources.
                  </p>
                  <p>
                    When you visit an external website or use a third-party
                    service, that provider&apos;s privacy policy and terms may
                    apply. PSCO does not control independent third-party
                    websites&apos; privacy practices, so we encourage you to
                    review their policies before submitting personal
                    information.
                  </p>
                </section>

                <section className="privacy-policy-part" id="storage-retention">
                  <span className="directory-kicker">07 · Retention</span>
                  <h2>Data Storage and Retention</h2>
                  <p>
                    PSCO retains personal information only for as long as
                    reasonably necessary to fulfil the purpose for which it
                    was collected, maintain relevant organizational records,
                    administer membership or event activities, resolve
                    disputes, and meet applicable legal obligations.
                  </p>
                  <p>
                    Retention periods may vary by information type and
                    service. When information is no longer required, it may be
                    securely deleted, anonymized, or otherwise disposed of,
                    subject to applicable legal and operational requirements.
                  </p>
                </section>

                <section className="privacy-policy-part" id="data-security">
                  <span className="directory-kicker">08 · Security</span>
                  <h2>Data Security</h2>
                  <p>
                    PSCO takes reasonable measures appropriate to the
                    information and services involved to protect personal
                    information against unauthorized access, disclosure,
                    alteration, loss, or misuse. However, no website,
                    electronic transmission, or storage system can be
                    guaranteed completely secure. Avoid transmitting
                    confidential or sensitive information through unsecured
                    channels.
                  </p>
                </section>

                <section className="privacy-policy-part" id="privacy-rights">
                  <span className="directory-kicker">09 · Your choices</span>
                  <h2>Your Privacy Rights and Choices</h2>
                  <p>
                    Depending on applicable law and the circumstances of
                    processing, you may be able to:
                  </p>
                  <ul>
                    <li>Request access to personal information held about you.</li>
                    <li>Request correction of inaccurate or incomplete information.</li>
                    <li>Request deletion of information where applicable.</li>
                    <li>Withdraw consent where consent is the legal basis for processing.</li>
                    <li>Opt out of optional communications.</li>
                    <li>Ask questions or raise concerns about how your information is handled.</li>
                  </ul>
                  <p>
                    To make a privacy-related request, contact PSCO using the
                    details below. We may need to verify your identity before
                    responding.
                  </p>
                </section>

                <section className="privacy-policy-part" id="childrens-privacy">
                  <span className="directory-kicker">10 · Children</span>
                  <h2>Children&apos;s Privacy</h2>
                  <p>
                    PSCO&apos;s website is intended primarily for professional,
                    educational, research, and organizational purposes. We do
                    not knowingly collect children&apos;s personal information
                    through services intended for children. If you believe a
                    child has provided personal information to PSCO
                    inappropriately, please contact us so we can assess the
                    request and take appropriate action.
                  </p>
                </section>

                <section className="privacy-policy-part" id="international-processing">
                  <span className="directory-kicker">11 · International processing</span>
                  <h2>International Data Processing</h2>
                  <p>
                    Some website hosting providers or third-party services may
                    process or store information in countries other than
                    Pakistan. Where applicable, PSCO will take reasonable
                    steps to ensure such processing is handled in accordance
                    with relevant contractual safeguards and applicable legal
                    requirements.
                  </p>
                </section>

                <section className="privacy-policy-part" id="policy-changes">
                  <span className="directory-kicker">12 · Updates</span>
                  <h2>Changes to This Privacy Policy</h2>
                  <p>
                    PSCO may update this policy to reflect changes in its
                    website, services, technology, or legal obligations. The
                    latest version, together with its updated revision date,
                    will be published on this page. We encourage visitors to
                    review it periodically.
                  </p>
                </section>

                <section className="privacy-policy-part" id="contact">
                  <span className="directory-kicker">13 · Contact</span>
                  <h2>Contact Us</h2>
                  <p>
                    For questions, concerns, or requests regarding this
                    Privacy Policy or your personal information, contact:
                  </p>
                  <address className="privacy-policy-contact">
                    <strong>Pakistan Society of Clinical Oncology (PSCO)</strong>
                    <a href="mailto:info@psco.com.pk">info@psco.com.pk</a>
                    <a href="tel:+923314682979">+92 331 4682979</a>
                    <span>KIRAN Hospital, Gulzar-e-Hijri, Scheme 33, Karachi, Pakistan.</span>
                    <a href="https://psco.vercel.app/">psco.vercel.app</a>
                  </address>
                </section>
              </article>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
