import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type ElectionArchivePageProps = {
  title: string;
  contentHeading: string;
  paragraphs: [string, string];
  variant: "commissioner" | "results" | "contestants" | "next-date";
  eyebrow: string;
};

export function ElectionArchivePage({
  title,
  contentHeading,
  paragraphs,
  variant,
  eyebrow,
}: ElectionArchivePageProps) {
  const pageClass = `election-archive-page election-archive-${variant}`;

  return (
    <>
      <SiteHeader activeLabel="PSCO Election" />
      <main className={`site-main directory-main ${pageClass}`}>
        <div className="main-inner">
          <div className="directory-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/psco-election">PSCO Election</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{title}</span>
            </nav>

            <header className="election-archive-hero">
              <span className="election-archive-eyebrow">{eyebrow}</span>
              <h1>{title}</h1>
              <span className="election-archive-mark" aria-hidden="true">
                {variant === "commissioner"
                  ? "EC"
                  : variant === "results"
                    ? "01"
                    : variant === "next-date"
                      ? "DATE"
                      : "PE"}
              </span>
            </header>

            <article className="election-archive-content">
              <div className="election-archive-content-heading">
                <span className="election-archive-eyebrow">
                  Pakistan Society of Clinical Oncology
                </span>
                <h2>{contentHeading}</h2>
              </div>
              <div className="election-archive-copy">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
