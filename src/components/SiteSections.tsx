import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { MemberGrid } from "@/components/MemberGrid";
import { SocialLinks } from "@/components/SocialLinks";
import {
  chiefAdvisor,
  executiveCouncil,
  executiveDirectors,
  events,
  oncoMemories,
  presidentInitiatives,
  programs,
  pscoAtAGlance,
  products,
  statistics,
} from "@/data/siteData";

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`.trim()}>{children}</p>;
}

export function HeroSection() {
  const notices = [
    { src: "/images/noticeboard/finalcall.png", alt: "ONCO 2027 final call for abstracts poster" },
    { src: "/images/noticeboard/notice%20board1.jpg", alt: "PSCO noticeboard image 1" },
    { src: "/images/noticeboard/noticeboard3.jpeg", alt: "PSCO noticeboard image 3" },
  ];

  return (
    <section className="hero-grid" id="home" aria-labelledby="hero-title">
      <div className="hero-welcome psco-hero">
        <span className="hero-orbit" aria-hidden="true" />
        <Eyebrow className="psco-pill">National oncology community</Eyebrow>
        <h1 id="hero-title">
          Better care starts with <span className="accent">better connection.</span>
        </h1>
        <p className="hero-description">
          PSCO brings oncology specialists, researchers, educators and emerging
          professionals together to advance evidence-based cancer care across Pakistan.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary psco-btn primary" href="#about">Explore PSCO <span aria-hidden="true">→</span></Link>
          <Link className="button button-outline psco-btn" href="#events">See CME Activities</Link>
        </div>
        <div className="hero-footer">
          <p className="hero-note">Education · Research · Collaboration · Prevention</p>
          <div className="hero-logo">
            <Image
              className="hero-logo-desktop"
              src="/images/psco-main-logo.png"
              alt="Pakistan Society of Clinical Oncology"
              width={742}
              height={137}
            />
            <Image
              className="hero-logo-mobile"
              src="/images/PSCO-lOGO%20white.png"
              alt="Pakistan Society of Clinical Oncology"
              width={742}
              height={137}
            />
          </div>
        </div>
      </div>

      <div className="noticeboard-card glass psco-announcement" role="region" aria-label="PSCO announcements">
        <div className="noticeboard-window">
          {notices.map((notice, index) => (
            <div
              className={`noticeboard-item noticeboard-slide-${index + 1}`}
              key={notice.src}
            >
              <Image
                className="noticeboard-backdrop"
                src={notice.src}
                alt=""
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 38vw, 27vw"
              />
              <Image
                className="noticeboard-poster"
                src={notice.src}
                alt={notice.alt}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 38vw, 27vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductsSection() {
  return (
    <section className="products-section" aria-labelledby="products-title">
      <div className="products-heading">
        <h2 id="products-title">PSCO Platforms</h2>
        <Link className="products-explore-link" href="#platforms-grid">
          Explore our digital platforms <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="products-grid" id="platforms-grid">
        {products.map((product) => (
          <Link
            className="product-card platform-card"
            href={product.href}
            key={product.title}
            rel={product.external ? "noopener noreferrer" : undefined}
            target={product.external ? "_blank" : undefined}
          >
            <span className={`product-image ${"imageClassName" in product ? product.imageClassName : ""}`.trim()}>
              <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 600px) 100vw, 50vw" />
            </span>
            <span className="product-copy">
              <strong>{product.title}</strong>
              <span>{product.description}</span>
            </span>
            <span className="product-arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function StatisticsSection() {
  return (
    <section className="stats-section" aria-label="Cancer care in Pakistan">
      {statistics.map((item, index) => (
        <article className={`stat-card stat-card-${index + 1}`} key={item.value}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </article>
      ))}
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="about-onco-grid" id="about" aria-label="About PSCO and ONCO 2027">
      <article className="about-psco-card">
        <div className="about-psco-copy">
          <Eyebrow>About the society</Eyebrow>
          <h2>About PSCO</h2>
          <p>
            The Pakistan Society of Clinical Oncology (PSCO) serves as a leading
            professional platform dedicated to uniting cancer-care specialists
            and healthcare professionals to promote excellence in oncology
            through collaboration, innovation, research, and education. By
            fostering multidisciplinary engagement, advancing professional
            development, facilitating knowledge exchange, and strengthening
            strategic partnerships, PSCO strives to enhance the standards of
            cancer prevention, diagnosis, treatment, and patient care across
            Pakistan. The Society also works to encourage scientific
            advancement, support evidence-based clinical practices, and create
            opportunities for meaningful collaboration among oncology
            professionals. Through its continued efforts, PSCO aims to
            contribute to a more integrated, progressive, and accessible
            cancer-care system while strengthening the future of oncology in
            Pakistan.
          </p>
          <div className="about-psco-actions">
            <Link className="about-psco-link" href="#research">
              Discover PSCO <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="about-psco-mark">
          <Image
            src="/images/psco-main-logo.png"
            alt="Pakistan Society of Clinical Oncology"
            width={742}
            height={137}
            sizes="(max-width: 700px) 70vw, 18vw"
          />
          <span>Connecting expertise.<br />Improving cancer care.</span>
        </div>
      </article>

      <article className="onco-info-card" aria-labelledby="onco-info-title">
        <p className="eyebrow">PSCO annual congress</p>
        <h2 id="onco-info-title">All You Need to Know About <span>ONCO 2027</span></h2>
        <div className="onco-brand">
          <Image
            src="/images/onco-2027-logo.png"
            alt="ONCO 2027, Evidence Based Precision"
            width={300}
            height={158}
            sizes="(max-width: 700px) 100vw, 300px"
          />
        </div>
        <p className="onco-subtitle">Annual Cancer Congress</p>
        <div className="onco-highlights">
          <h3>Key highlights</h3>
          <ul>
            <li>Organizing Committee</li>
            <li>Scientific Committee</li>
            <li>Women for Oncology</li>
            <li>Industry Participation Guidelines</li>
            <li>Sponsorship Package</li>
          </ul>
        </div>
        <div className="onco-actions">
          <a
            className="button onco-read-more"
            href="https://conference.psco.com.pk/login"
            rel="noopener noreferrer"
            target="_blank"
          >
            Abstract Submission Form <span aria-hidden="true">↗</span>
          </a>
          <Link className="button onco-read-more" href="/onco-2027">
            Read More <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>
    </section>
  );
}

export function ResearchSection() {
  return (
    <section className="membership-banner" id="research" aria-label="Join and follow PSCO">
      <div className="membership-banner-inner">
        <div className="membership-banner-copy">
          <p className="membership-banner-eyebrow">Pakistan Society of Clinical Oncology</p>
          <h2>Join Pakistan&apos;s Premier Oncology Network <span>&amp; Elevate Patient Care</span></h2>
          <Link className="button membership-banner-button" href="/become-a-member">
            Become a Member <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="membership-banner-social">
          <h3>Follow us</h3>
          <SocialLinks className="membership-social-links" />
        </div>
      </div>
    </section>
  );
}

export function CommunitySection() {
  return (
    <section className="community-grid" aria-label="President’s message and PSCO at a glance">
      <article className="president-card">
        <div className="president-heading">
          <div className="president-portrait">
            <Image
              src="/images/executives%20images/president%20image.jpg"
              alt="Dr. Azhar Rashid, President of PSCO"
              fill
              sizes="(max-width: 600px) 96px, 112px"
            />
          </div>
          <div>
            <Eyebrow>President’s message</Eyebrow>
            <h2>Dr. Azhar Rashid</h2>
            <p className="president-role">President, PSCO</p>
          </div>
        </div>
        <div className="president-message">
          <p>I am deeply honored to serve as President of PSCO. This role carries great responsibility, and I am committed to advancing oncology care, education, and research through key initiatives:</p>
          <ol>
            {presidentInitiatives.map((initiative) => (
              <li key={initiative.title}>
                <strong>{initiative.title}</strong>
                <span> — {initiative.description}</span>
              </li>
            ))}
          </ol>
          <p>These programs empower our next generation. By fostering mentorship and educational opportunities, we cultivate professionals who lead with knowledge and compassion. Their growth remains essential for oncology’s future.</p>
          <p>Together, we will inspire innovation, spread awareness, and enhance patient care. I’m grateful for your trust and excited to collaborate. Let us move forward with unity and purpose.</p>
          <p className="president-signature"><strong>Dr. Azhar Rashid</strong><span>President,<br />Pakistan Society of Clinical Oncology</span></p>
        </div>
      </article>

      <article className="glance-card">
        <Eyebrow>Our mission &amp; impact</Eyebrow>
        <h2>PSCO at a Glance</h2>
        <p className="glance-intro">Explore the priorities shaping a stronger oncology community in Pakistan.</p>
        <div className="glance-list">
          {pscoAtAGlance.map((item) => (
            <details className="glance-item" key={item.question}>
              <summary>
                <span className="glance-plus" aria-hidden="true" />
                <span>{item.question}</span>
                <span className="glance-chevron" aria-hidden="true">›</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <Link
          className="button button-primary glance-cta"
          href="https://conference.psco.com.pk/"
          rel="noopener noreferrer"
          target="_blank"
        >
          ONCO Registration <span aria-hidden="true">↗</span>
        </Link>
      </article>
    </section>
  );
}

export function ProgramsSection() {
  return (
    <section className="programs-panel content-section" id="programs">
        <div className="programs-heading">
          <Eyebrow>Explore our programs</Eyebrow>
          <h2>
            Room to learn.
            <br />
            <span className="programs-heading-accent">Space to lead.</span>
          </h2>
        </div>
        <div className="program-list">
          {programs.map((program, index) => (
            <Link className="program-row" href={`/programs/${program.slug}`} key={program.title}>
              <span className="program-index">0{index + 1}</span>
              <span className="program-copy"><strong>{program.title}</strong><span>{program.description}</span></span>
              <span className="program-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
    </section>
  );
}

export function EventsSection() {
  return (
    <section className="content-section events-section" id="events" aria-labelledby="events-title">
      <div className="events-intro">
        <Eyebrow>Learn, connect, advance</Eyebrow>
        <h2 id="events-title">Upcoming CME Activities</h2>
        <p>
          Practical learning opportunities that bring oncology professionals
          together to share knowledge and strengthen care.
        </p>
        <span className="events-intro-count"><strong>04</strong> featured activities</span>
      </div>
      <div className="events-list">
        {events.map((event) => (
          <article className="event-card" key={event.title}>
            <div className="event-card-image">
              <Image src={event.image} alt={event.imageAlt} fill sizes="112px" />
            </div>
            <div className="event-card-copy">
              <h3>
                <Link href={event.href} target={event.external ? "_blank" : undefined} rel={event.external ? "noopener noreferrer" : undefined}>
                  {event.title}
                </Link>
              </h3>
              <p className="event-author">{event.author}</p>
            </div>
            <Link
              className="event-card-link"
              href={event.href}
              target={event.external ? "_blank" : undefined}
              rel={event.external ? "noopener noreferrer" : undefined}
              aria-label={`Learn more about ${event.title}`}
            >
              <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
        <div className="events-action">
          <Link
            className="button button-primary"
            href="https://conference.psco.com.pk/"
            target="_blank"
            rel="noopener noreferrer"
          >
            See All Events <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const memoryCard = (index: number) => {
    const memory = oncoMemories[index];

    return (
      <figure className={`gallery-image gallery-image-${index + 1}`} key={`${memory.year}-${memory.image}`}>
        <div className="gallery-image-frame">
          <Image
            src={memory.image}
            alt={memory.alt}
            fill
            sizes="(max-width: 600px) 78vw, (max-width: 900px) 42vw, 24vw"
          />
          <span className="gallery-year">{memory.year}</span>
        </div>
        <figcaption>
          <span>{memory.note}</span>
          <span className="gallery-index">{String(index + 1).padStart(2, "0")}</span>
        </figcaption>
      </figure>
    );
  };

  return (
    <section className="gallery-section" id="onco-memories" aria-labelledby="onco-memories-title">
      <div className="gallery-showcase">
        <div className="gallery-intro">
          <Eyebrow>ONCO Memories</Eyebrow>
          <h2 id="onco-memories-title">People, ideas and progress.</h2>
          <p>Snapshots from PSCO’s learning environment — where clinical expertise, collaboration and community come together.</p>
          <Link className="button gallery-cta" href="#events">Explore upcoming events <span aria-hidden="true">→</span></Link>
        </div>
        {oncoMemories.map((_, index) => memoryCard(index))}
      </div>
    </section>
  );
}

export function LeadershipSection() {
  const members = [...executiveDirectors, chiefAdvisor, ...executiveCouncil];

  return (
    <section className="content-section leadership-section" id="leadership">
      <div className="leadership-heading">
        <Eyebrow>Executive Council</Eyebrow>
        <h2>Leadership with purpose.</h2>
        <p>Guiding PSCO’s work across clinical practice, research, education and professional development.</p>
      </div>
      <MemberGrid members={members} />
    </section>
  );
}

export function MembershipSection() {
  return (
    <section className="membership-cta" id="membership">
      <div>
        <Eyebrow>Join the PSCO community</Eyebrow>
        <h2>Build better connections<br />across oncology.</h2>
        <p>Become part of Pakistan’s professional oncology community.</p>
      </div>
      <Link className="button button-light" href="/become-a-member">Become a Member <span aria-hidden="true">→</span></Link>
    </section>
  );
}
