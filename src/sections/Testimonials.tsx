import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { achievements, patents, research } from "../i18n/content";
import { Reveal } from "../components/Reveal";
import { EASE } from "../lib/motion";

export function Testimonials() {
  const { t, tx } = useLang();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % achievements.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = achievements[index];
  const move = (offset: number) => setIndex((currentIndex) => (currentIndex + offset + achievements.length) % achievements.length);

  return (
    <section
      id="testimonials"
      className="container-x py-24 md:py-36"
      aria-roledescription="carousel"
      aria-label={t.testimonials.heading}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <Reveal>
        <span className="eyebrow">{t.testimonials.eyebrow}</span>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em]">
          {t.testimonials.heading}
        </h2>
      </Reveal>

      <div className="mt-10 border-y border-line py-8 md:mt-16 md:py-12">
        <AnimatePresence mode="wait">
          <motion.article
            key={current.num}
            role="group"
            aria-roledescription="slide"
            aria-label={`${t.testimonials.item} ${index + 1} ${t.certifications.of} ${achievements.length}`}
            aria-live="polite"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="min-h-[250px]"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="font-mono text-sm tracking-widest text-accent">{current.num} / 06</span>
              <span className="eyebrow text-right">{tx(current.meta)}</span>
            </div>
            <h3 className="mt-8 max-w-4xl font-display text-[clamp(1.7rem,4vw,3.8rem)] font-medium leading-[1.08]">
              {tx(current.title)}
            </h3>
            <p className="mt-5 max-w-3xl text-balance text-muted md:text-lg">{tx(current.description)}</p>
            {current.num === "05" && (
              <ul className="mt-6 grid max-w-4xl gap-3 md:grid-cols-2" aria-label={t.testimonials.patents}>
                {patents.map((patent) => (
                  <li key={patent.applicationNumber} className="rounded-xl border border-line p-4">
                    <p className="text-sm leading-relaxed">{patent.title}</p>
                    <p className="mt-3 font-mono text-xs text-muted">{patent.status} · {t.testimonials.application} {patent.applicationNumber} · {patent.filingDate}</p>
                  </li>
                ))}
              </ul>
            )}
            {current.num === "06" && (
              <div className="mt-6 max-w-4xl rounded-xl border border-line p-4">
                <p className="text-sm leading-relaxed">{research.title}</p>
                <p className="mt-2 text-sm text-muted">{research.journal} · {research.role}</p>
                <p className="mt-2 font-mono text-xs text-accent">{t.testimonials.researchStatus}: {research.status}</p>
              </div>
            )}
          </motion.article>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")} / {String(achievements.length).padStart(2, "0")}</span>
          <div className="flex items-center gap-2">
            <button type="button" aria-label={t.testimonials.previous} onClick={() => move(-1)} className="h-11 w-11 rounded-full border border-line transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-accent">←</button>
            <button type="button" aria-label={t.testimonials.next} onClick={() => move(1)} className="h-11 w-11 rounded-full border border-line transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-accent">→</button>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            {achievements.map((item, dotIndex) => (
              <button
                key={item.num}
                type="button"
                aria-label={`${t.testimonials.item} ${dotIndex + 1}`}
                aria-current={dotIndex === index}
                onClick={() => setIndex(dotIndex)}
                className="h-2 rounded-full transition-all duration-300"
                style={{ width: dotIndex === index ? 28 : 8, background: dotIndex === index ? "var(--color-accent)" : "var(--color-line)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
