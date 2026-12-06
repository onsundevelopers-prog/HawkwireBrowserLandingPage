import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { Section } from "./section";

const steps = [
  {
    title: "Search",
    lead: "Ask in a sentence.",
    body: "HawkWire runs the question across the open web, academic indexes and public records at the same time, instead of asking you to think in keywords first.",
    detail: "One question, several indexes",
  },
  {
    title: "Discover",
    lead: "Find the documents, not just the pages.",
    body: "Results start with the primary record: studies, datasets, filings and first-hand reporting. The pages that summarise them come after, marked as summaries.",
    detail: "Primary sources first",
  },
  {
    title: "Evaluate",
    lead: "Look at what a page actually is.",
    body: "Domain type, publication date, named authorship and outgoing citations are read from the page itself and shown as plain checks, not a score.",
    detail: "Plain checks, no score",
  },
  {
    title: "Understand",
    lead: "Put the sources next to each other.",
    body: "Overlapping claims are compared, and disagreements stay visible. An overview tells you where the evidence is thin instead of averaging it into confidence.",
    detail: "Conflicts stay in the text",
  },
  {
    title: "Explore",
    lead: "Leave with the source, not just the answer.",
    body: "Every sentence keeps a route back to its origin. Follow a citation, open the primary document, or take the whole trail with you.",
    detail: "One click to the origin",
  },
];

export function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, "change", (value) => {
    const next = Math.min(
      steps.length - 1,
      Math.max(0, Math.floor(value * steps.length)),
    );
    setActive(next);
  });

  return (
    <Section id="how-it-works" bordered>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="max-w-[16ch] text-balance text-[clamp(2rem,3.7vw,3rem)] font-medium leading-[1.06] tracking-[-0.032em]">
            Five steps between a question and a source.
          </h2>
          <p className="mt-6 max-w-[38ch] text-[15.5px] leading-[1.65] text-ink/60">
            The same path every search takes, whether you ask about fasting,
            heat or microplastics. You can stop it at any point and look at the
            working.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <span className="font-mono text-[11px] tabular-nums text-ink/55">
              {String(active + 1).padStart(2, "0")} / 05
            </span>
            <div className="h-px flex-1 bg-mist">
              <motion.div
                className="h-px origin-left bg-verdigris"
                style={{ scaleX: progress }}
              />
            </div>
          </div>
        </div>

        <div ref={trackRef} className="relative">
          <div
            className="absolute bottom-6 left-[15px] top-6 w-px bg-mist"
            aria-hidden="true"
          />
          <motion.div
            className="absolute bottom-6 left-[15px] top-6 w-px origin-top bg-verdigris/70"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />

          <ol className="space-y-2">
            {steps.map((step, index) => {
              const isActive = index === active;
              const isPast = index < active;

              return (
                <li key={step.title} className="relative pl-11">
                  <span
                    className={`absolute left-[7px] top-[26px] size-[17px] rounded-full border transition-colors duration-300 ${
                      isActive
                        ? "border-verdigris bg-verdigris"
                        : isPast
                          ? "border-verdigris/60 bg-paper"
                          : "border-ink/20 bg-paper"
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`absolute inset-[4px] rounded-full transition-colors ${
                        isActive
                          ? "bg-paper"
                          : isPast
                            ? "bg-verdigris/60"
                            : "bg-ink/10"
                      }`}
                    />
                  </span>

                  <div
                    className={`rounded-2xl px-4 py-5 transition-colors duration-300 sm:px-5 ${
                      isActive ? "bg-white/60" : "bg-transparent"
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10.5px] tabular-nums text-ink/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-medium tracking-[0.02em] text-ink/55">
                        {step.title}
                      </span>
                    </div>
                    <h3
                      className={`mt-2 text-[20px] font-medium leading-snug tracking-[-0.015em] transition-colors duration-300 sm:text-[22px] ${
                        isActive ? "text-ink" : "text-ink/60"
                      }`}
                    >
                      {step.lead}
                    </h3>
                    <p
                      className={`mt-2 max-w-[52ch] text-[14.5px] leading-[1.62] transition-colors duration-300 ${
                        isActive ? "text-ink/60" : "text-ink/55"
                      }`}
                    >
                      {step.body}
                    </p>
                    <p
                      className={`mt-3 text-[11.5px] transition-colors duration-300 ${
                        isActive ? "text-verdigris" : "text-ink/50"
                      }`}
                    >
                      {step.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
