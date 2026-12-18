"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { sidebarNavigation, type SidebarNavigationEntry } from "@/data/siteData";

function homeSectionHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

function entryIsActive(entry: SidebarNavigationEntry, activeLabel: string): boolean {
  return entry.label === activeLabel ||
    ("children" in entry &&
      entry.children.some((child) => entryIsActive(child, activeLabel)));
}

function DesktopSubmenuItems({
  items,
  activeLabel,
}: {
  items: SidebarNavigationEntry[];
  activeLabel: string;
}) {
  return items.map((child) =>
    "children" in child ? (
      <details className="sidebar-nested-menu" key={child.label}>
        <summary
          className={`sidebar-sublink sidebar-nested-trigger${
            entryIsActive(child, activeLabel) ? " is-active active" : ""
          }`}
        >
          <span>{child.label}</span>
          <span className="sidebar-caret" aria-hidden="true" />
        </summary>
        <div className="sidebar-submenu sidebar-nested-submenu">
          <DesktopSubmenuItems items={child.children} activeLabel={activeLabel} />
        </div>
      </details>
    ) : (
      <Link
        className={`sidebar-sublink${child.label === activeLabel ? " active" : ""}`}
        aria-current={child.label === activeLabel ? "page" : undefined}
        href={homeSectionHref(child.href)}
        key={child.label}
      >
        {child.label}
      </Link>
    ),
  );
}

function MobileSubmenuItems({
  items,
  activeLabel,
}: {
  items: SidebarNavigationEntry[];
  activeLabel: string;
}) {
  return items.map((child) =>
    "children" in child ? (
      <MobileSubmenuGroup
        item={child}
        activeLabel={activeLabel}
        key={child.label}
      />
    ) : (
      <Link
        className={child.label === activeLabel ? "active" : undefined}
        aria-current={child.label === activeLabel ? "page" : undefined}
        href={homeSectionHref(child.href)}
        key={child.label}
      >
        {child.label}
      </Link>
    ),
  );
}

function MobileSubmenuGroup({
  item,
  activeLabel,
}: {
  item: SidebarNavigationEntry & { children: SidebarNavigationEntry[] };
  activeLabel: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`mobile-submenu-group${isOpen ? " is-open" : ""}`}>
      <button
        type="button"
        className={`mobile-submenu-trigger${entryIsActive(item, activeLabel) ? " is-active active" : ""}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {item.label}
        <span className="mobile-menu-caret" aria-hidden="true" />
      </button>
      {isOpen && (
        <div className="mobile-submenu-list">
          <MobileSubmenuItems items={item.children} activeLabel={activeLabel} />
        </div>
      )}
    </div>
  );
}

function Brand({
  compact = false,
  logoSrc = "/images/psco-main-logo.png",
  logoWidth = 742,
}: {
  compact?: boolean;
  logoSrc?: string;
  logoWidth?: number;
}) {
  return (
    <Link className={`brand${compact ? " brand-compact" : ""}`} href="/" aria-label="PSCO home">
      <Image
        className="brand-logo"
        src={compact ? "/images/PSCO-lOGO%20white.png" : logoSrc}
        alt="Pakistan Society of Clinical Oncology"
        width={compact ? 1000 : logoWidth}
        height={137}
        priority
      />
    </Link>
  );
}

export function SiteHeader({ activeLabel = "Home" }: { activeLabel?: string }) {
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const openMobileItem = sidebarNavigation.find(
    (item) => "children" in item && item.label === openMobileMenu,
  );
  const isItemActive = (item: (typeof sidebarNavigation)[number]) =>
    item.label === activeLabel ||
    ("children" in item &&
      item.children.some((child) => entryIsActive(child, activeLabel)));

  return (
    <>
      <aside className="desktop-sidebar psco-sidebar" aria-label="Main navigation">
        <Brand />
        <p className="sidebar-label">NAVIGATION</p>
        <nav className="sidebar-links">
          {sidebarNavigation.map((item) => (
            "children" in item ? (
              <details
                className="sidebar-menu"
                key={item.label}
              >
                <summary
                  className={`sidebar-link${isItemActive(item) ? " is-active active" : ""}`}
                >
                  <span>{item.label}</span>
                  <span className="sidebar-caret" aria-hidden="true" />
                </summary>
                <div className="sidebar-submenu">
                  <DesktopSubmenuItems items={item.children} activeLabel={activeLabel} />
                </div>
              </details>
            ) : "href" in item ? (
              <Link
                className={`sidebar-link${item.label === activeLabel ? " is-active active" : ""}`}
                href={homeSectionHref(item.href)}
                key={item.label}
              >
                <span>{item.label}</span>
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="sidebar-link sidebar-link-disabled"
                key={item.label}
                title="Link will be added when the page is ready"
              >
                <span>{item.label}</span>
                <span className="sidebar-coming-soon">Soon</span>
              </span>
            )
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="sidebar-rule" />
          <p>Pakistan Society<br />of Clinical Oncology</p>
        </div>
      </aside>

      <header className="mobile-header psco-topbar">
        <Brand compact />
        <Link className="button button-primary mobile-join" href="/become-a-member">Join PSCO</Link>
      </header>

      <div className="desktop-topbar psco-topbar">
        <Link className="desktop-topbar-brand" href="/#home">
          <Image src="/icon.png" alt="" width={16} height={16} />
          <span className="desktop-topbar-brand-name">PSCO</span>
          <span className="desktop-topbar-brand-separator" aria-hidden="true">·</span>
          Pakistan Society of Clinical Oncology
        </Link>
        <nav aria-label="Quick links">
          <Link href="/#events">News &amp; Updates</Link>
          <a href="https://conference.psco.com.pk/">Events</a>
          <Link href="/#research">Resources</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>

      <nav className="mobile-bottom-nav psco-sidebar" aria-label="Mobile navigation">
        {sidebarNavigation.map((item) => (
          "children" in item ? (
            <div
              className={`mobile-menu${isItemActive(item) ? " is-active" : ""}${openMobileMenu === item.label ? " is-open" : ""}`}
              key={item.label}
            >
              <button
                type="button"
                className={`mobile-menu-trigger${isItemActive(item) ? " active" : ""}`}
                aria-expanded={openMobileMenu === item.label}
                onClick={() =>
                  setOpenMobileMenu((open) => open === item.label ? null : item.label)
                }
              >
                {item.label}
                <span className="mobile-menu-caret" aria-hidden="true" />
              </button>
            </div>
          ) : "href" in item ? (
            <Link
              className={`mobile-nav-link${item.label === activeLabel ? " is-active active" : ""}`}
              href={homeSectionHref(item.href)}
              key={item.label}
            >
              {item.label}
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="mobile-nav-link mobile-nav-disabled"
              key={item.label}
              title="Link will be added when the page is ready"
            >
              {item.label}
              <span>Soon</span>
            </span>
          )
        ))}
      </nav>
      {openMobileItem && "children" in openMobileItem && (
        <div className="mobile-submenu">
          <MobileSubmenuItems
            items={openMobileItem.children}
            activeLabel={activeLabel}
          />
        </div>
      )}
    </>
  );
}

export function BrandLockup() {
  return <Brand logoSrc="/images/PSCO-lOGO%20white.png" logoWidth={1000} />;
}
