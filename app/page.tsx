"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LiquidField } from "./liquid-field";
import { SiteNav } from "./site-nav";
import { ContactCard } from "./contact-card";
import { facts, profile, story, workItems } from "@/lib/about";
import { projects } from "@/lib/projects";

type LanguageMode = "plain" | "technical";
function LanguageDoodle({ kind }: { kind: LanguageMode }) {
  if (kind === "plain") {
    return (
      <svg className="language-doodle language-doodle-plain" viewBox="0 0 104 56" aria-hidden="true">
        <path className="plain-person-body" d="M5 55V44c0-9 5-14 14-14s14 5 14 14v11" />
        <circle className="plain-person-head" cx="19" cy="19" r="9" />
        <circle className="plain-person-eye" cx="16" cy="18" r="1.2" />
        <circle className="plain-person-eye" cx="22" cy="18" r="1.2" />
        <path className="plain-person-smile" d="M16 23q3 3 6 0" />
        <path className="plain-speech-bubble" d="M44 9h17c5 0 8 4 8 9v4c0 5-3 8-8 8h-8l-7 6 1-6h-3c-5 0-8-3-8-8v-4c0-5 3-9 8-9Z" />
        <circle className="plain-speech-dot" cx="45" cy="20" r="1.6" />
        <circle className="plain-speech-dot" cx="53" cy="20" r="1.6" />
        <circle className="plain-speech-dot" cx="61" cy="20" r="1.6" />
        <path className="plain-person-body" d="M71 55V44c0-9 5-14 14-14s14 5 14 14v11" />
        <circle className="plain-person-head" cx="85" cy="19" r="9" />
        <circle className="plain-person-eye plain-listener-eye" cx="82" cy="18" r="1.2" />
        <circle className="plain-person-eye plain-listener-eye" cx="88" cy="18" r="1.2" />
        <path className="plain-listener-smile" d="M82 23q3 3 6 0" />
        <circle className="plain-listener-aha-mouth" cx="85" cy="24" r="2.2" />
        <path className="plain-aha-rays" d="m77 7-3-4m11 1V1m8 6 3-4" />
      </svg>
    );
  }

  return (
    <svg className="language-doodle language-doodle-hood" viewBox="0 0 104 56" aria-hidden="true">
      <path className="language-car" d="M8 34c0-4 3-7 8-7h41c6 0 9 3 9 7v11H8Z" />
      <path className="language-engine" d="M19 35h26m-19 5h12" />
      <circle className="language-wheel" cx="19" cy="45" r="6" />
      <circle className="language-wheel" cx="55" cy="45" r="6" />
      <path className="language-hood-panel" d="M52 27H11c-3 0-4 3-3 5h44Z" />
      <g className="language-mechanic">
        <circle className="language-person-head" cx="85" cy="15" r="9" />
        <circle className="language-person-eye" cx="82" cy="14" r="1.2" />
        <circle className="language-person-eye" cx="88" cy="14" r="1.2" />
        <path className="language-person-smile" d="M82 19q3 3 6 0" />
        <path className="language-person-body" d="M71 55V39c0-8 5-13 14-13s14 5 14 13v16" />
      </g>
      <path className="language-arm-rest" d="M75 33 69 45" />
      <path className="language-arm-explore" d="M75 33Q67 23 54 26" />
      <circle className="language-hand" cx="54" cy="26" r="3" />
    </svg>
  );
}

export default function Home() {
  const [languageMode, setLanguageMode] = useState<LanguageMode>("plain");

  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".about-page");
    if (!page || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });

    page.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => revealObserver.observe(element));

    page.classList.add("motion-ready");
    return () => {
      revealObserver.disconnect();
      page.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const track = document.querySelector<HTMLElement>(".roadmap-track");
    if (!track) return;

    const milestones = Array.from(track.querySelectorAll<HTMLElement>("[role='listitem']"));
    let frame = 0;
    track.classList.add("is-enhanced");

    const updateJourney = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.innerWidth > 700) return;
        const marker = window.innerHeight * 0.68;
        const bounds = track.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (marker - bounds.top - 28) / Math.max(1, bounds.height - 72)));
        track.style.setProperty("--journey-progress", String(progress));
        milestones.forEach((milestone) => {
          milestone.classList.toggle("is-reached", milestone.getBoundingClientRect().top < marker);
        });
      });
    };

    updateJourney();
    window.addEventListener("scroll", updateJourney, { passive: true });
    window.addEventListener("resize", updateJourney);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateJourney);
      window.removeEventListener("resize", updateJourney);
    };
  }, []);

  return (
    <main className="about-page">
      <SiteNav home />

      <section className="about-hero" id="top" aria-labelledby="about-hero-title">
        <LiquidField className="about-hero-liquid" />
        <div className="about-hero-content">
          <h1 id="about-hero-title">{story.hero}</h1>
          <div className="about-hero-bottom">
            <p>{profile.description}</p>
            <div className="about-contact-links" aria-label="Contact links">
              <ContactCard className="about-contact-trigger">Email</ContactCard>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
        <a className="about-scroll-cue" href="#roadmap">Keep scrolling</a>
      </section>

      <section className="about-origin" id="roadmap" aria-labelledby="about-snow-title">
        <div className="about-snow">
          <div className="about-snow-visual" aria-hidden="true">
            <LiquidField dark />
            <span className="course-line course-line-one" />
            <span className="course-line course-line-two" />
            <span className="course-line course-line-three" />
          </div>
          <div className="about-snow-copy" data-reveal>
            <h2 id="about-snow-title">I used to snowboard for Team USA.</h2>
            <p>
              I competed at four Junior World Championships and won five national events. Later, I spent three years coaching national and international athletes.
            </p>
          </div>
        </div>

        <div className="about-facts" id="timeline" aria-label="Before to now roadmap">
          <div className="roadmap-track" role="list">
            <svg className="roadmap-path" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <marker id="roadmap-arrow" markerWidth="22" markerHeight="18" refX="19" refY="9" orient="auto" markerUnits="userSpaceOnUse">
                  <path className="roadmap-arrowhead" d="M0,0 L22,9 L0,18 Z" />
                </marker>
              </defs>
              <path
                className="roadmap-path-line"
                d="M0 128 C72 128 105 62 171 62 C237 62 278 108 343 108 C408 108 455 78 514 78 C580 78 620 142 686 142 C752 142 798 106 857 106 C922 106 967 126 1029 126 C1073 126 1104 121 1134 121"
                markerEnd="url(#roadmap-arrow)"
              />
            </svg>
            {facts.map((fact) => (
              <div key={fact.label} role="listitem">
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-intro" id="about" aria-labelledby="about-intro-title">
        <div className="about-intro-copy" data-reveal>
          <h2 id="about-intro-title">The path here was not exactly linear.</h2>
          {story.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className="about-statement" aria-label="Working perspective">
        <LiquidField className="about-statement-liquid" dark />
        <p data-reveal>{story.perspective}</p>
      </section>

      <section className="about-work" id="work" aria-labelledby="about-work-title">
        <div className="about-section-heading" data-reveal>
          <div>
            <h2 id="about-work-title">What I actually do.</h2>
          </div>
          <div className="language-toggle" role="group" aria-label="Choose description style">
            <button
              aria-pressed={languageMode === "plain"}
              className={languageMode === "plain" ? "is-active" : ""}
              onClick={() => setLanguageMode("plain")}
              type="button"
            >
              <LanguageDoodle kind="plain" />
              <span>Plain English</span>
            </button>
            <button
              aria-pressed={languageMode === "technical"}
              className={languageMode === "technical" ? "is-active" : ""}
              onClick={() => setLanguageMode("technical")}
              type="button"
            >
              <LanguageDoodle kind="technical" />
              <span>Under the hood</span>
            </button>
          </div>
        </div>

        <div className="work-list" aria-live="polite">
          {workItems.map((item) => (
            <article className="work-line" data-reveal key={item.title}>
              <h3>{item.title}</h3>
              <p>{item[languageMode]}</p>
            </article>
          ))}
        </div>

      </section>

      <section className="about-foundation" id="education" aria-labelledby="about-foundation-title">
        <div className="foundation-heading" data-reveal>
          <h2 id="about-foundation-title">What shaped the work.</h2>
        </div>

        <div className="foundation-body">
          <div className="foundation-story" data-reveal>
            <p className="foundation-story-intro">
              Snowboarding brought me to Colorado, and I fell in love with Boulder. It gave me room to keep pursuing the sport while exploring a growing interest in business, data, and how things work.
            </p>
            <p className="foundation-story-intro">
              I studied Business Analytics and Information Management at the University of Colorado Boulder. Later, I completed a semester-long AI in Business and Finance course through Columbia Executive Education. Different chapters, same instinct: understand how things work, then make them useful.
            </p>
          </div>

          <div className="foundation-brain" data-reveal role="img" aria-label="Illustration of a brain">
            <svg viewBox="0 0 620 520" aria-hidden="true">
              <path className="brain-fill" d="M310 459C281 468 254 455 237 430C204 449 161 434 146 399C105 397 78 360 91 322C59 300 57 258 83 233C72 199 91 165 124 154C126 119 156 94 190 98C201 72 224 56 252 54C286 52 310 80 310 115V459Z" />
              <path className="brain-fill brain-fill-right" d="M310 459C339 468 366 455 383 430C416 449 459 434 474 399C515 397 542 360 529 322C561 300 563 258 537 233C548 199 529 165 496 154C494 119 464 94 430 98C419 72 396 56 368 54C334 52 310 80 310 115V459Z" />
              <path className="brain-line" d="M310 112V458M190 99C221 106 232 132 224 161M124 154C157 145 182 165 185 194M83 233C115 221 143 238 151 267M91 322C126 306 160 325 165 360M146 399C177 376 215 387 237 430M252 54C276 69 282 95 273 119M430 99C399 106 388 132 396 161M496 154C463 145 438 165 435 194M537 233C505 221 477 238 469 267M529 322C494 306 460 325 455 360M474 399C443 376 405 387 383 430M368 54C344 69 338 95 347 119" />
              <path className="brain-line brain-line-soft" d="M189 194C225 190 249 210 247 245M151 267C192 261 217 284 211 319M165 360C203 345 240 360 254 394M431 194C395 190 371 210 373 245M469 267C428 261 403 284 409 319M455 360C417 345 380 360 366 394M247 245C267 230 289 234 310 252M373 245C353 230 331 234 310 252M211 319C249 304 282 316 310 344M409 319C371 304 338 316 310 344" />
            </svg>
          </div>
        </div>
      </section>

      <section className="about-projects" id="projects" aria-labelledby="about-projects-title">
        <div className="about-section-heading about-projects-heading" data-reveal>
          <h2 id="about-projects-title">Things I build to understand things better</h2>
        </div>
        <div className="project-strips">
          {projects.map((project) => {
            const content = (
              <>
              <div className={`project-strip-image${project.slug === "noise-to-action" ? " project-strip-image--nta" : ""}`}>
                {project.previewImage ? (
                  <>
                    <img className="project-image-echo project-image-echo-one" src={project.previewImage} alt="" aria-hidden="true" />
                    <img className="project-image-echo project-image-echo-two" src={project.previewImage} alt="" aria-hidden="true" />
                    <img className="project-image-main" src={project.previewImage} alt="" />
                  </>
                ) : null}
              </div>
              <div className="project-strip-copy">
                <p className="project-strip-meta">{project.status}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                {project.liveUrl ? <span>Read the case study</span> : null}
              </div>
              </>
            );

            return project.liveUrl ? (
              <Link className="project-strip" data-reveal href={`/projects/${project.slug}`} key={project.slug}>
                {content}
              </Link>
            ) : (
              <article className="project-strip" data-reveal key={project.slug}>
                {content}
              </article>
            );
          })}
        </div>
      </section>

      <footer className="about-footer" id="contact">
        <LiquidField dark />
        <div className="about-footer-content" data-reveal>
          <h2>Let&apos;s connect!</h2>
          <a className="about-footer-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </main>
  );
}
