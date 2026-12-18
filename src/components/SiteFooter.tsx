import Link from "next/link";
import { footerNavigation, footerResources } from "@/data/siteData";
import { BrandLockup } from "@/components/SiteHeader";
import { SocialLinks } from "@/components/SocialLinks";

function homeSectionHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-about">
          <BrandLockup />
          <p>Pakistan Society of Clinical Oncology</p>
          <p>Advancing cancer care through education, research and collaboration.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          {footerNavigation.map((item) => <Link href={homeSectionHref(item.href)} key={item.label}>{item.label}</Link>)}
        </div>
        <div className="footer-column">
          <h2>Resources</h2>
          {footerResources.map((item) => <Link href={homeSectionHref(item.href)} key={item.label}>{item.label}</Link>)}
        </div>
        <div className="footer-column footer-contact">
          <h2>Contact</h2>
          <p>Email: <a href="mailto:info@psco.com.pk">info@psco.com.pk</a></p>
          <p>Phone: <a href="tel:+923314682979">+92 331 4682979</a></p>
          <p>Address: KIRAN Hospital, Gulzar e Hijri, Scheme 33, Karachi.</p>
          <SocialLinks />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© PSCO — Pakistan Society of Clinical Oncology</span>
        <span>Education · Research · Collaboration · Prevention</span>
      </div>
    </footer>
  );
}
