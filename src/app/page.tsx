import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { NewsletterProgramsSection } from "@/components/NewsletterProgramsSection";
import {
  AboutSection,
  CommunitySection,
  EventsSection,
  GallerySection,
  HeroSection,
  LeadershipSection,
  MembershipSection,
  ProductsSection,
  ProgramsSection,
  ResearchSection,
  StatisticsSection,
} from "@/components/SiteSections";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="site-main home-page">
        <div className="main-inner">
          <HeroSection />
          <ProductsSection />
          <AboutSection />
          <CommunitySection />
          <StatisticsSection />
          <NewsletterProgramsSection />
        </div>
        <div className="main-inner">
          <ResearchSection />
        </div>
        <div className="main-inner">
          <ProgramsSection />
          <EventsSection />
        </div>
        <div className="main-inner">
          <GallerySection />
          <LeadershipSection />
          <MembershipSection />
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
