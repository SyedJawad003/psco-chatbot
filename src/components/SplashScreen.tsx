"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function SplashScreen() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leaveTimer = window.setTimeout(
      () => setIsLeaving(true),
      reducedMotion ? 450 : 1750,
    );
    const hideTimer = window.setTimeout(
      () => setIsVisible(false),
      reducedMotion ? 600 : 2150,
    );

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-label="Loading the PSCO website"
      className={`site-splash${isLeaving ? " is-leaving" : ""}`}
      role="status"
    >
      <span className="splash-corner splash-corner-top">PSCO / PAKISTAN</span>
      <div className="splash-content">
        <div className="splash-logo-frame">
          <Image
            src="/images/psco-main-logo.png"
            alt="Pakistan Society of Clinical Oncology"
            width={742}
            height={137}
            priority
            sizes="(max-width: 600px) 72vw, 360px"
          />
        </div>
        <p className="splash-tagline">Advancing cancer care, together.</p>
        <span className="splash-spinner" aria-hidden="true" />
        <p className="splash-loading-label">Preparing your PSCO experience</p>
      </div>
      <span className="splash-corner splash-corner-bottom">EDUCATION · RESEARCH · COLLABORATION</span>
    </div>
  );
}
