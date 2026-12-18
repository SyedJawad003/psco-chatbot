import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "5th FARO Webinar: Recurrent Head and Neck Cancer | PSCO",
  description:
    "Event archive for the 5th FARO Webinar on treatment strategies for recurrent head and neck cancer, with a focus on brachytherapy, held April 22, 2021.",
};

export default function FaroWebinar2021Page() {
  return (
    <>
      <SiteHeader activeLabel="5th FARO Webinar: Recurrent Head and Neck Cancer" />
      <main className="site-main directory-main faro-webinar-main">
        <div className="main-inner">
          <div className="directory-page faro-webinar-page">
            <nav className="directory-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Past Events</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">5th FARO Webinar</span>
            </nav>

            <header className="directory-hero faro-webinar-hero">
              <span className="directory-kicker">
                Federation of Asian Organizations for Radiation Oncology
              </span>
              <h1>5th FARO Webinar</h1>
              <p>
                A regional expert discussion on new approaches to recurrent
                head and neck cancer, with a focus on brachytherapy.
              </p>
              <div className="directory-hero-foot">
                <span>April 22, 2021 · Online webinar</span>
                <span className="directory-hero-mark" aria-hidden="true">FARO / 05</span>
              </div>
            </header>

            <section className="faro-webinar-2021-showcase" aria-label="Webinar poster and event overview">
              <figure className="faro-webinar-poster faro-webinar-2021-poster">
                <Image
                  src="/images/faro-webinar-2021.png"
                  alt="Poster for the 5th FARO Webinar on classification and treatment strategies for recurrent head and neck cancer, with a focus on brachytherapy"
                  width={458}
                  height={1536}
                  priority
                  sizes="(max-width: 700px) 100vw, 430px"
                />
                <figcaption>
                  The 5th FARO Webinar · April 22, 2021
                </figcaption>
              </figure>

              <div className="faro-webinar-card faro-webinar-2021-overview">
                <span className="directory-kicker">About the event</span>
                <h2>New perspectives on recurrent head and neck cancer</h2>
                <p>
                  The 5th FARO Webinar brought together radiation oncology
                  specialists to examine the classification and treatment of
                  recurrent head and neck cancer, with particular attention to
                  the role of brachytherapy.
                </p>
                <p>
                  The online program featured expert presentations, regional
                  panel discussion, and audience questions, creating a shared
                  learning opportunity for oncology professionals across Asia.
                </p>

                <dl className="faro-webinar-2021-facts">
                  <div>
                    <dt>Date</dt>
                    <dd>April 22, 2021</dd>
                  </div>
                  <div>
                    <dt>Time</dt>
                    <dd>20:00–22:00 Beijing time</dd>
                  </div>
                  <div>
                    <dt>Format</dt>
                    <dd>Online webinar</dd>
                  </div>
                  <div>
                    <dt>Topic</dt>
                    <dd>Recurrent head and neck cancer and brachytherapy</dd>
                  </div>
                </dl>
              </div>
            </section>

            <section className="faro-webinar-card faro-webinar-2021-program" aria-labelledby="faro-2021-program-title">
              <span className="directory-kicker">Program highlights</span>
              <h2 id="faro-2021-program-title">Learning through international exchange</h2>
              <div className="faro-webinar-2021-highlights">
                <article>
                  <span aria-hidden="true">01</span>
                  <h3>Expert presentation</h3>
                  <p>
                    Prof. Junjie Wang presented on treatment strategies for
                    recurrent head and neck cancer.
                  </p>
                </article>
                <article>
                  <span aria-hidden="true">02</span>
                  <h3>Regional panel</h3>
                  <p>
                    Panelists from India, Japan, and the United States shared
                    perspectives and joined the discussion.
                  </p>
                </article>
                <article>
                  <span aria-hidden="true">03</span>
                  <h3>Audience discussion</h3>
                  <p>
                    The program concluded with questions, discussion, and
                    closing remarks connecting participants across the region.
                  </p>
                </article>
              </div>
            </section>

            <section className="faro-webinar-card faro-webinar-2021-faculty" aria-labelledby="faro-2021-faculty-title">
              <span className="directory-kicker">Featured faculty</span>
              <h2 id="faro-2021-faculty-title">An international exchange of expertise</h2>
              <p>
                The webinar brought together radiation oncology leaders and
                head and neck cancer specialists from across the region.
                Opening greetings, the featured presentation, and panel
                discussion offered participants several perspectives on the
                treatment of recurrent disease.
              </p>
              <div className="faro-webinar-2021-faculty-grid">
                <article>
                  <span className="directory-kicker">Speaker</span>
                  <h3>Prof. Junjie Wang</h3>
                  <p>Presented the webinar&apos;s featured lecture.</p>
                </article>
                <article>
                  <span className="directory-kicker">Moderator</span>
                  <h3>Dr. Henry Kodrat</h3>
                  <p>Guided the speaker introduction and session.</p>
                </article>
                <article>
                  <span className="directory-kicker">Opening greetings</span>
                  <h3>Prof. Masahiro Hiraoka</h3>
                  <p>Joined the opening remarks with Prof. Xianshu Gao.</p>
                </article>
                <article>
                  <span className="directory-kicker">Closing remarks</span>
                  <h3>Prof. Ivan Tham</h3>
                  <p>Closed the webinar and its regional exchange.</p>
                </article>
              </div>
              <div className="faro-webinar-2021-panel">
                <span className="directory-kicker">Panelists</span>
                <p>
                  Prof. Sarbani Ghosh Laskar · Prof. Naoya Murakami ·
                  Prof. Gordon L. Grado
                </p>
              </div>
            </section>

            <section className="faro-webinar-card faro-webinar-2021-session" aria-labelledby="faro-2021-session-title">
              <span className="directory-kicker">The evening&apos;s program</span>
              <h2 id="faro-2021-session-title">A focused session with time for discussion</h2>
              <p>
                Scheduled in Beijing time, the webinar moved from opening
                remarks and speaker introductions to the main presentation,
                followed by panel comments and audience questions.
              </p>
              <ol className="faro-webinar-2021-timeline">
                <li>
                  <time>20:00</time>
                  <div>
                    <h3>Opening remarks</h3>
                    <p>Welcome from FARO leaders and the opening guests.</p>
                  </div>
                </li>
                <li>
                  <time>20:10</time>
                  <div>
                    <h3>Speaker introduction</h3>
                    <p>Moderator Dr. Henry Kodrat introduces the featured speaker.</p>
                  </div>
                </li>
                <li>
                  <time>20:15</time>
                  <div>
                    <h3>Featured presentation</h3>
                    <p>
                      Prof. Junjie Wang discusses classification and treatment
                      strategies for recurrent head and neck cancer, focusing
                      on brachytherapy.
                    </p>
                  </div>
                </li>
                <li>
                  <time>21:00</time>
                  <div>
                    <h3>Panel comments and audience Q&amp;A</h3>
                    <p>Panel reflections lead into an open discussion with participants.</p>
                  </div>
                </li>
                <li>
                  <time>21:50</time>
                  <div>
                    <h3>Closing remarks</h3>
                    <p>Final reflections and a group photo conclude the webinar.</p>
                  </div>
                </li>
              </ol>
            </section>

            <section className="faro-webinar-2021-related" aria-label="More FARO webinar archives">
              <div>
                <span className="directory-kicker">Continue exploring the FARO archive</span>
                <h2>Winning the Fight Against Cancer</h2>
                <p>
                  Visit the 25th FARO Webinar archive on radiotherapy in
                  comprehensive cancer control strategies.
                </p>
              </div>
              <Link className="button button-primary" href="/faro-webinar-2023">
                View the 25th FARO Webinar <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
