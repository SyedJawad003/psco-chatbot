import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Managing Breast Cancer in Young Women | PSCO",
  description:
    "An archive of the Young Women's Forum virtual event on managing breast cancer in young women, held September 20, 2023.",
};

export default function ManagingBreastCancerYoungWomenPage() {
  return (
    <>
      <SiteHeader activeLabel="Managing Breast Cancer in Young Women" />
      <main className="site-main directory-main young-women-forum-main">
        <div className="main-inner">
          <div className="directory-page young-women-forum-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Past Events</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Young Women&apos;s Forum</span>
            </nav>

            <header className="young-women-forum-hero">
              <span className="onco-archive-section-label">Young Women&apos;s Forum</span>
              <h1>Managing Breast Cancer in Young Women</h1>
              <p>
                A virtual forum bringing experts, survivors, caregivers, and
                advocates together to explore the unique challenges faced by
                young women dealing with breast cancer.
              </p>
              <div className="young-women-forum-meta">
                <span>September 20, 2023</span>
                <span>Virtual forum</span>
              </div>
            </header>

            <section className="young-women-forum-poster-card" aria-labelledby="young-women-forum-poster-title">
              <div className="symposium-poster-heading">
                <div>
                  <span className="onco-archive-section-label">Event archive</span>
                  <h2 id="young-women-forum-poster-title">Young Women&apos;s Forum poster</h2>
                </div>
                <span className="onco-poster-year">September · 2023</span>
              </div>
              <figure className="young-women-forum-poster-frame">
                <Image
                  src="/images/events/managing-breast-cancer-young-women.png"
                  alt="Young Women's Forum poster for Managing Breast Cancer in Young Women, a virtual forum on September 20, 2023"
                  fill
                  sizes="(max-width: 700px) 100vw, 620px"
                  priority
                />
              </figure>
            </section>

            <section className="young-women-forum-details" aria-label="About the forum">
              <span className="onco-archive-section-label">About the forum</span>
              <h2>Learning and support for young patients</h2>
              <p>
                The forum aimed to bring global clinical expertise and scientific
                updates together, discuss difficult cases, and explore
                multidisciplinary approaches and current guidelines for young
                patients with breast cancer.
              </p>
              <p>
                It also sought to help address learning gaps as research and
                evidence continue to develop, supporting healthcare professionals
                who care for young patients.
              </p>
              <Link className="symposium-back-link" href="/onco-2024">
                Back to ONCO 2024: 25th Annual Cancer Congress <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
