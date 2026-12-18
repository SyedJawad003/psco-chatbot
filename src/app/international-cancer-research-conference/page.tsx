import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "International Cancer Research Conference | PSCO",
  description: "International Cancer Research Conference announcement from PSCO.",
};

export default function InternationalCancerResearchConferencePage() {
  return (
    <>
      <SiteHeader />
      <main className="site-main international-research-main">
        <div className="international-post-column">
          <article className="international-post">
            <header className="international-post-heading">
              <h1>International Cancer Research Conference</h1>
              <p className="international-post-meta">
                By <span>Admin</span> <span aria-hidden="true">/</span> PSCO
              </p>
            </header>
          </article>

          <nav className="international-post-navigation" aria-label="Post navigation">
            <Link href="/shaukat-khanum-symposium">
              <span className="international-post-nav-label">← &nbsp; Previous</span>
              <span className="international-post-nav-title">
                Shaukat Khanum Cancer Symposium 2026
              </span>
            </Link>
            <span className="international-post-nav-divider" aria-hidden="true" />
          </nav>

          <section className="international-comment-panel" aria-labelledby="comment-title">
            <h2 id="comment-title">Leave a Comment</h2>
            <p>
              Your email address will not be published. Required fields are marked *
            </p>
            <form className="international-comment-form">
              <label className="international-comment-label" htmlFor="comment">
                Comment
              </label>
              <textarea id="comment" name="comment" placeholder="Type here." required />
              <div className="international-comment-fields">
                <label>
                  <span>Name*</span>
                  <input name="name" autoComplete="name" required />
                </label>
                <label>
                  <span>Email*</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  <span>Website</span>
                  <input name="website" type="url" autoComplete="url" />
                </label>
              </div>
              <button type="button" className="international-comment-submit">
                Post Comment
              </button>
            </form>
          </section>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
