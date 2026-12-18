import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { programPages } from "@/data/programPages";

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(programPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = programPages[slug];

  return program
    ? {
        title: `${program.title} | PSCO`,
        description: program.description,
      }
    : { title: "Program | PSCO" };
}

export default async function ProgramDetailPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = programPages[slug];

  if (!program) notFound();

  return (
    <>
      <SiteHeader activeLabel="R & D wing" />
      <main className="site-main directory-main">
        <div className="main-inner">
          <div className="directory-page program-detail-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#programs">Programs</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{program.title}</span>
            </nav>

            <header className="directory-hero program-detail-hero">
              <span className="directory-kicker">{program.eyebrow}</span>
              <h1>{program.title}</h1>
              <p>{program.description}</p>
              <div className="directory-hero-foot">
                <span>Pakistan Society of Clinical Oncology</span>
                <Link href="/#programs">Explore all programs <span aria-hidden="true">↗</span></Link>
              </div>
            </header>

            <section className="program-detail-sections" aria-label={`${program.title} information`}>
              {program.sections.map((section, index) => (
                <article className="program-detail-card" key={section.title}>
                  <span className="program-detail-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2>{section.title}</h2>
                    <p>{section.body}</p>
                    {section.points && (
                      <ul>
                        {section.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </section>

            <nav className="program-detail-links" aria-label="Related PSCO resources">
              <span>Continue exploring PSCO</span>
              <div>
                {program.links.map((link) => (
                  <Link
                    className="button program-detail-link"
                    href={link.href}
                    key={link.href}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    target={link.external ? "_blank" : undefined}
                  >
                    {link.label}
                    {link.external && <span aria-hidden="true">↗</span>}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
