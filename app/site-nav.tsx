"use client";

import { useEffect, useRef } from "react";
import { ContactCard } from "./contact-card";

type NavDoodleKind = "eyes" | "typing" | "crane" | "wave";

function NavDoodle({ kind }: { kind: NavDoodleKind }) {
  if (kind === "eyes") {
    return (
      <span className="nav-doodle nav-doodle-eyes" aria-hidden="true">
        <svg className="nav-icon-svg" viewBox="0 0 64 44">
          <ellipse className="eye-outline" cx="18" cy="19" rx="13" ry="12" />
          <g className="eye-gaze"><circle className="eye-pupil" cx="18" cy="20" r="5" /></g>
          <ellipse className="eye-outline" cx="46" cy="19" rx="13" ry="12" />
          <g className="eye-gaze"><circle className="eye-pupil" cx="46" cy="20" r="5" /></g>
          <ellipse className="eye-shock-mouth" cx="32" cy="36" rx="4" ry="5" />
        </svg>
      </span>
    );
  }

  if (kind === "typing") {
    return (
      <span className="nav-doodle nav-doodle-typing" aria-hidden="true">
        <i className="doodle-screen" />
        <i className="doodle-keyboard" />
        <i className="doodle-hand doodle-hand-left" />
        <i className="doodle-hand doodle-hand-right" />
      </span>
    );
  }

  if (kind === "crane") {
    return (
      <span className="nav-doodle nav-doodle-crane" aria-hidden="true">
        <svg className="nav-icon-svg" viewBox="0 0 64 44">
          <path className="crane-frame" d="M12 40V10M6 40h20M12 10h43M12 10 23 4M22 10 12 20m10-10L12 30" />
          <path className="crane-cab" d="M8 14h13v9H8z" />
          <path className="crane-cable-svg" d="M49 10v20" />
          <rect className="crane-load-svg" x="42" y="29" width="14" height="10" rx="2" />
        </svg>
      </span>
    );
  }

  return (
    <span className="nav-doodle nav-doodle-wave" aria-hidden="true">
      <svg className="nav-icon-svg" viewBox="0 0 64 44">
        <circle className="wave-head" cx="27" cy="13" r="9" />
        <circle className="wave-eye" cx="24" cy="12" r="1.3" />
        <circle className="wave-eye" cx="30" cy="12" r="1.3" />
        <path className="wave-smile" d="M24 16q3 3 6 0" />
        <path className="wave-body" d="M13 42c0-12 5-18 14-18s14 6 14 18" />
        <g className="wave-arm-svg">
          <path d="M38 30 49 18" />
          <circle cx="51" cy="15" r="4" />
          <path d="m49 11-1-5m5 5 2-5m0 8 5-2" />
        </g>
      </svg>
    </span>
  );
}

function AnimatedNavLink({ href, kind, label }: {
  href: string;
  kind: NavDoodleKind;
  label: string;
}) {
  return (
    <a className="animated-nav-link" href={href}>
      <NavDoodle kind={kind} />
      <span className="nav-link-label">{label}</span>
    </a>
  );
}

export function SiteNav({ home = false }: { home?: boolean }) {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const icon = headerRef.current?.querySelector<SVGSVGElement>(".nav-doodle-eyes svg");
    if (!icon) return;

    const trackEyes = (event: globalThis.PointerEvent) => {
      const bounds = icon.getBoundingClientRect();
      const dx = event.clientX - (bounds.left + bounds.width / 2);
      const dy = event.clientY - (bounds.top + bounds.height * 19 / 44);
      const distance = Math.sqrt(dx * dx + dy * dy + 70 * 70);
      icon.style.setProperty("--eye-x", `${(dx / distance * 6).toFixed(2)}px`);
      icon.style.setProperty("--eye-y", `${(dy / distance * 4.2).toFixed(2)}px`);
    };
    window.addEventListener("pointermove", trackEyes, { passive: true });
    return () => window.removeEventListener("pointermove", trackEyes);
  }, []);

  const section = (id: string) => home ? `#${id}` : `/#${id}`;

  return (
    <header className="about-nav" ref={headerRef}>
      <a className="about-wordmark" href={section("top")} aria-label="Jacob McCarthy, back to top">Jacob McCarthy</a>
      <nav aria-label="Main navigation">
        <AnimatedNavLink href={section("roadmap")} kind="eyes" label="About" />
        <AnimatedNavLink href={section("work")} kind="typing" label="Work" />
        <AnimatedNavLink href={section("projects")} kind="crane" label="Projects" />
        <ContactCard className="animated-nav-link about-nav-contact">
          <NavDoodle kind="wave" />
          <span className="nav-link-label">Say hello</span>
        </ContactCard>
      </nav>
    </header>
  );
}
