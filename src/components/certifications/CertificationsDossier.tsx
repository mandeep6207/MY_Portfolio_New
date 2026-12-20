import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "../../i18n/LanguageContext";
import { certificationCategories, certifications, type Certification, type CertificationCategory } from "../../data/certifications";
import "./certifications.css";

type Props = { compact?: boolean };
type CategoryKey = "all" | "aiMl" | "dataScience" | "programming" | "hackathons";
type CategoryFilter = "all" | CertificationCategory;
type DossierPhase = "closed" | "opening" | "open" | "closing" | "complete";

const CATEGORY_TABS: { key: CategoryKey; category: CategoryFilter }[] = [
  { key: "all", category: "all" },
  { key: "aiMl", category: "AI & ML" },
  { key: "dataScience", category: "Data Science" },
  { key: "programming", category: "Programming" },
  { key: "hackathons", category: "Hackathons" },
];

const OPEN_UNITS = 0.9;
const PAGE_UNIT = 0.82;
const CLOSE_UNITS = 0.9;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const ease = (value: number) => {
  const progress = clamp(value, 0, 1);
  return progress * progress * (3 - 2 * progress);
};

function getPhase(progress: number, totalUnits: number, closeAt: number): DossierPhase {
  if (progress <= 0.015) return "closed";
  if (progress >= totalUnits - 0.015) return "complete";
  if (progress < OPEN_UNITS) return "opening";
  if (progress >= closeAt) return "closing";
  return "open";
}

export function CertificationsDossier({ compact = false }: Props) {
  const { t } = useLang();
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<DossierPhase>("closed");
  const [preview, setPreview] = useState<Certification | null>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<Array<HTMLDivElement | null>>([]);
  const vellumRefs = useRef<Array<HTMLDivElement | null>>([]);
  const animationRef = useRef({ current: 0, target: 0 });
  const dragRef = useRef<{ startX: number; startUnit: number; moved: boolean } | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const visibleCertificates = useMemo(
    () => certifications.filter((item) => category === "all" || item.category === category),
    [category],
  );
  const pageCount = visibleCertificates.length;
  const turnCount = Math.max(0, pageCount - 1);
  const closeAt = OPEN_UNITS + turnCount * PAGE_UNIT;
  const totalUnits = closeAt + CLOSE_UNITS;
  const currentCertificate = visibleCertificates[Math.min(activeIndex, Math.max(0, pageCount - 1))];
  const categoryLabel = (value: CertificationCategory) => {
    if (value === "AI & ML") return t.certifications.categories.aiMl;
    if (value === "Data Science") return t.certifications.categories.dataScience;
    if (value === "Programming") return t.certifications.categories.programming;
    return t.certifications.categories.hackathons;
  };

  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    animationRef.current = { current: 0, target: 0 };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mobile = window.matchMedia("(max-width: 760px)").matches;
    let frame = 0;

    const applyPose = (value: number) => {
      const progress = clamp(value, 0, totalUnits);
      const open = progress < OPEN_UNITS
        ? ease(progress / OPEN_UNITS)
        : progress >= closeAt
          ? 1 - ease((progress - closeAt) / CLOSE_UNITS)
          : 1;
      const book = bookRef.current;
      const cover = coverRef.current;
      const shadow = shadowRef.current;
      if (book) {
        const cameraX = (0.5 - open) * 2.8;
        const cameraY = Math.sin(open * Math.PI) * 1.5;
        const scaleX = mobile ? 1 : 0.53 + open * 0.47;
        book.style.transform = `translate3d(0, ${-Math.sin(open * Math.PI) * 5}px, 0) rotateX(${cameraX}deg) rotateY(${cameraY}deg) scaleX(${scaleX})`;
        book.style.setProperty("--book-open", String(open));
      }
      if (cover) {
        cover.style.left = mobile ? "0%" : `${open * 50}%`;
        cover.style.width = mobile ? "100%" : `${100 - open * 50}%`;
        cover.style.transform = `translateZ(${30 - open * 50}px) rotateY(${-178 * open}deg)`;
        cover.style.zIndex = open > 0.55 ? "1" : "30";
        cover.style.setProperty("--cover-shadow", String(Math.sin(open * Math.PI)));
      }
      if (shadow) {
        shadow.style.opacity = String(0.25 + open * 0.5);
        shadow.style.transform = `translateY(${18 + open * 8}px) scale(${0.68 + open * 0.3}, ${0.88 + open * 0.08})`;
      }

      leafRefs.current.slice(0, pageCount).forEach((leaf, index) => {
        if (!leaf) return;
        const turnProgress = clamp((progress - OPEN_UNITS - index * PAGE_UNIT) / PAGE_UNIT, 0, 1);
        const angle = -180 * ease(turnProgress);
        const depth = turnProgress >= 1 ? index + 1 : turnProgress > 0 ? pageCount + 20 : pageCount - index + 2;
        leaf.style.transform = `translateZ(${(pageCount - index) * 1.5}px) rotateY(${angle}deg)`;
        leaf.style.zIndex = String(depth);
        leaf.style.setProperty("--flip-shadow", String(Math.sin(turnProgress * Math.PI)));
        const vellum = vellumRefs.current[index];
        if (vellum) {
          vellum.style.transform = `translateZ(${(pageCount - index) * 1.5 + 1.2}px) rotateY(${angle}deg)`;
          vellum.style.zIndex = String(depth + 1);
        }
      });

      let nextIndex = 0;
      if (pageCount > 1 && progress >= OPEN_UNITS) {
        nextIndex = clamp(Math.floor((progress - OPEN_UNITS) / PAGE_UNIT + 0.5), 0, pageCount - 1);
      }
      setActiveIndex((previous) => previous === nextIndex ? previous : nextIndex);
      const nextPhase = getPhase(progress, totalUnits, closeAt);
      setPhase((previous) => previous === nextPhase ? previous : nextPhase);
    };

    const tick = () => {
      frame = 0;
      const state = animationRef.current;
      if (reducedMotion) {
        state.current = state.target;
      } else {
        state.current += (state.target - state.current) * 0.18;
        if (Math.abs(state.target - state.current) < 0.001) state.current = state.target;
      }
      applyPose(state.current);
      if (Math.abs(state.target - state.current) >= 0.001) frame = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };
    const updateTarget = () => {
      const available = Math.max(1, runway.offsetHeight - window.innerHeight);
      const traveled = clamp(-runway.getBoundingClientRect().top / available, 0, 1);
      animationRef.current.target = traveled * totalUnits;
      schedule();
    };
    const updateViewport = () => {
      mobile = window.matchMedia("(max-width: 760px)").matches;
      updateTarget();
    };

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateViewport);
    updateTarget();
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateViewport);
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(refreshFrame);
    };
  }, [closeAt, pageCount, totalUnits]);

  useEffect(() => {
    if (!preview) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLButtonElement>(".cert-dossier__preview-close")?.focus();
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreview(null);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [preview]);

  useEffect(() => {
    setActiveIndex(0);
  }, [category]);

  const scrollToUnit = (unit: number, smooth = true) => {
    const runway = runwayRef.current;
    if (!runway) return;
    const available = Math.max(0, runway.offsetHeight - window.innerHeight);
    const start = window.scrollY + runway.getBoundingClientRect().top;
    const fraction = totalUnits > 0 ? clamp(unit / totalUnits, 0, 1) : 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: start + available * fraction,
      behavior: smooth && !reduce ? "smooth" : "auto",
    });
  };

  const goToPage = (index: number) => {
    if (!pageCount) return;
    const safeIndex = clamp(index, 0, pageCount - 1);
    const unit = safeIndex === 0
      ? OPEN_UNITS + PAGE_UNIT * 0.08
      : OPEN_UNITS + (safeIndex - 1 + 0.68) * PAGE_UNIT;
    scrollToUnit(unit);
  };

  const goPrevious = () => {
    const progress = animationRef.current.current;
    if (progress >= closeAt) {
      goToPage(pageCount - 1);
    } else if (activeIndex > 0) {
      goToPage(activeIndex - 1);
    } else {
      scrollToUnit(0);
    }
  };

  const goNext = () => {
    const progress = animationRef.current.current;
    if (progress < OPEN_UNITS * 0.8) {
      if (pageCount) goToPage(0);
      else scrollToUnit(OPEN_UNITS);
    } else if (activeIndex < pageCount - 1) {
      goToPage(activeIndex + 1);
    } else {
      scrollToUnit(totalUnits);
    }
  };

  const selectCategory = (nextCategory: CategoryFilter) => {
    const runway = runwayRef.current;
    if (runway) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + runway.getBoundingClientRect().top),
        behavior: "auto",
      });
    }
    animationRef.current = { current: 0, target: 0 };
    setActiveIndex(0);
    setCategory(nextCategory);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target;
    if (target instanceof Element && target.closest("button, a, input")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      startX: event.clientX,
      startUnit: animationRef.current.current,
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const runway = runwayRef.current;
    if (!drag || !runway) return;
    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 4) drag.moved = true;
    if (!drag.moved) return;
    const bookWidth = Math.max(1, bookRef.current?.getBoundingClientRect().width ?? event.currentTarget.clientWidth);
    const targetUnit = clamp(drag.startUnit - (delta / bookWidth) * totalUnits, 0, totalUnits);
    animationRef.current.target = targetUnit;
    const available = Math.max(0, runway.offsetHeight - window.innerHeight);
    const start = window.scrollY + runway.getBoundingClientRect().top;
    window.scrollTo({
      top: start + available * (totalUnits ? targetUnit / totalUnits : 0),
      behavior: "auto",
    });
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    dragRef.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("button, a, input")) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      goPrevious();
    }
  };

  const onCategoryChange = (nextCategory: CategoryFilter) => selectCategory(nextCategory);
  const statusText = phase === "closed"
    ? t.certifications.instruction
    : phase === "complete"
      ? t.certifications.complete
      : currentCertificate
        ? `${t.certifications.page.toUpperCase()} ${String(activeIndex + 1).padStart(2, "0")} / ${String(pageCount).padStart(2, "0")} · ${currentCertificate.name.toUpperCase()}`
        : t.certifications.instruction;
  const displayedPage = pageCount ? String(Math.min(activeIndex + 1, pageCount)).padStart(2, "0") : "00";

  const renderCertificateCopy = (item: Certification, mobile = false) => (
    <div className={mobile ? "cert-dossier__mobile-copy" : "cert-dossier__copy"}>
      <span className="cert-dossier__category">{categoryLabel(item.category)}</span>
      <h3>{item.name}</h3>
      <p className="cert-dossier__issuer">{t.certifications.issuedBy} <strong>{item.issuer}</strong></p>
      <div className="cert-dossier__description">
        <span>{t.certifications.details}</span>
        <p>{item.description?.trim() || t.certifications.noDescription}</p>
      </div>
      {item.skills && item.skills.length > 0 && (
        <div className="cert-dossier__skills">
          <span>{t.certifications.skills}</span>
          <ul>{item.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
      )}
      {item.date && <p className="cert-dossier__date">{t.certifications.date}: {item.date}</p>}
      {item.credentialUrl && (
        <a className="cert-dossier__verify" href={item.credentialUrl} target="_blank" rel="noopener noreferrer">
          {t.certifications.verify} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );

  return (
    <section
      ref={runwayRef}
      id={compact ? "certifications" : "certifications-page"}
      className={`cert-dossier ${compact ? "cert-dossier--compact" : ""}`}
      style={{ height: `${(totalUnits + 1) * 100}svh` }}
      aria-labelledby={compact ? "cert-home-title" : "cert-page-title"}
    >
      <div className="cert-dossier__sticky">
        <header className="cert-dossier__header">
          <div className="cert-dossier__heading">
            <span className="eyebrow">{t.certifications.eyebrow}</span>
            <h2 id={compact ? "cert-home-title" : "cert-page-title"}>{t.certifications.title}</h2>
            <p>{t.certifications.description}</p>
          </div>
          <div className="cert-dossier__status" aria-live="polite">
            <span className={`cert-dossier__status-mark cert-dossier__status-mark--${phase}`} />
            <span>{statusText}</span>
          </div>
        </header>

        <nav className="cert-dossier__filters" aria-label={t.certifications.filter}>
          {CATEGORY_TABS.map((tab) => {
            const count = tab.category === "all"
              ? certifications.length
              : certificationCategories.includes(tab.category) ? certifications.filter((item) => item.category === tab.category).length : 0;
            const selected = category === tab.category;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={selected}
                className={selected ? "is-active" : ""}
                onClick={() => onCategoryChange(tab.category)}
              >
                {t.certifications.categories[tab.key]} <span>({count})</span>
              </button>
            );
          })}
        </nav>

        <div
          className="cert-dossier__stage"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
        >
          <div ref={shadowRef} className="cert-dossier__ground-shadow" aria-hidden="true" />
          <div
            ref={bookRef}
            className="cert-dossier__book"
            role="group"
            aria-roledescription="physical certificate book"
            aria-label={t.certifications.title}
            tabIndex={0}
          >
            <div className="cert-dossier__backboard" aria-hidden="true" />
            <div className="cert-dossier__page-block" aria-hidden="true" />

            <div className="cert-dossier__left-page">
              {currentCertificate
                ? renderCertificateCopy(currentCertificate)
                : <p className="cert-dossier__empty">{t.certifications.noResults}</p>}
            </div>

            <div className="cert-dossier__spine" aria-hidden="true">
              <span>MK</span>
              <i />
              <i />
              <i />
            </div>

            {visibleCertificates.map((item, index) => (
              <div key={`${item.id}-vellum`} ref={(node) => { vellumRefs.current[index] = node; }} className="cert-dossier__vellum" aria-hidden="true">
                <span className="cert-dossier__vellum-face cert-dossier__vellum-front" />
                <span className="cert-dossier__vellum-face cert-dossier__vellum-back" />
                <span className="cert-dossier__vellum-tab" />
              </div>
            ))}

            {visibleCertificates.map((item, index) => (
              <div key={item.id} ref={(node) => { leafRefs.current[index] = node; }} className="cert-dossier__leaf">
                <div className="cert-dossier__leaf-face cert-dossier__leaf-front">
                  {renderCertificateCopy(item, true)}
                  <div className="cert-dossier__image-panel">
                    {item.asset ? (
                      <img className="cert-dossier__certificate-image" src={item.asset} alt={`${item.name} certificate`} />
                    ) : (
                      <div className="cert-dossier__image-placeholder">
                        <span className="cert-dossier__document-icon" aria-hidden="true">
                          <svg viewBox="0 0 48 56" fill="none">
                            <path d="M7 2.5h22l12 12V53.5H7V2.5Z" />
                            <path d="M29 2.5v13h12M14 27h20M14 34h20M14 41h13" />
                          </svg>
                        </span>
                        <span>{t.certifications.imageUnavailable}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      className="cert-dossier__preview-trigger"
                      aria-label={`${t.certifications.previewImage}: ${item.name}`}
                      onClick={() => setPreview(item)}
                    >
                      {t.certifications.preview} <span aria-hidden="true">⤢</span>
                    </button>
                  </div>
                  {item.asset && (
                    <a className="cert-dossier__download" href={item.asset} download>
                      {t.certifications.download} <span aria-hidden="true">↓</span>
                    </a>
                  )}
                </div>
                <div className="cert-dossier__leaf-face cert-dossier__leaf-back" aria-hidden="true">
                  <span className="cert-dossier__leaf-back-mark">MK</span>
                </div>
              </div>
            ))}

            <div ref={coverRef} className="cert-dossier__cover">
              <div className="cert-dossier__cover-face cert-dossier__cover-front">
                <span className="cert-dossier__cover-monogram">MK</span>
                <span className="cert-dossier__cover-rule" />
                <span className="cert-dossier__cover-title">PROFESSIONAL CREDENTIALS</span>
                <span className="cert-dossier__cover-name">MANDEEP KUMAR</span>
                <span className="cert-dossier__cover-role">AI ENGINEER</span>
              </div>
              <div className="cert-dossier__cover-face cert-dossier__cover-inside">
                <span>MK</span>
                <small>MANDEEP KUMAR · AI ENGINEER</small>
              </div>
            </div>
          </div>
        </div>

        <div className="cert-dossier__navigation">
          <button type="button" className="cert-dossier__nav-arrow" aria-label={t.certifications.previous} onClick={goPrevious}>
            <span aria-hidden="true">←</span>
          </button>
          <div className="cert-dossier__page-nav" role="group" aria-label={t.certifications.filter}>
            {visibleCertificates.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={index === activeIndex}
                aria-label={`${t.certifications.page} ${index + 1}: ${item.name}`}
                onClick={() => goToPage(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{item.name}</span>
              </button>
            ))}
            {!pageCount && <span className="cert-dossier__no-pages">{t.certifications.noResults}</span>}
          </div>
          <span className="cert-dossier__counter" aria-live="polite">
            {displayedPage} <span>/</span> {String(pageCount).padStart(2, "0")}
          </span>
          <button type="button" className="cert-dossier__nav-arrow" aria-label={t.certifications.next} onClick={goNext}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {preview && (
        <div className="cert-dossier__preview-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreview(null); }}>
          <div ref={dialogRef} className="cert-dossier__preview-dialog" role="dialog" aria-modal="true" aria-label={`${t.certifications.preview}: ${preview.name}`}>
            <button type="button" className="cert-dossier__preview-close" onClick={() => setPreview(null)} aria-label={t.certifications.close}>×</button>
            <div className="cert-dossier__preview-art">
              {preview.asset ? (
                <img className="cert-dossier__certificate-image" src={preview.asset} alt={`${preview.name} certificate`} />
              ) : (
                <div className="cert-dossier__image-placeholder">
                  <span className="cert-dossier__document-icon" aria-hidden="true">
                    <svg viewBox="0 0 48 56" fill="none">
                      <path d="M7 2.5h22l12 12V53.5H7V2.5Z" />
                      <path d="M29 2.5v13h12M14 27h20M14 34h20M14 41h13" />
                    </svg>
                  </span>
                  <span>{t.certifications.imageUnavailable}</span>
                </div>
              )}
            </div>
            <div className="cert-dossier__preview-copy">
              <span className="cert-dossier__category">{categoryLabel(preview.category)}</span>
              <h3>{preview.name}</h3>
              <p>{t.certifications.issuedBy} <strong>{preview.issuer}</strong></p>
              {preview.credentialUrl && <a className="cert-dossier__verify" href={preview.credentialUrl} target="_blank" rel="noopener noreferrer">{t.certifications.verify} ↗</a>}
              {preview.asset && <a className="cert-dossier__verify" href={preview.asset} download>{t.certifications.download} ↓</a>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
