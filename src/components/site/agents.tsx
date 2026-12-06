import { ArrowUpRight, CircleDashed } from "lucide-react";
import { Section } from "./section";

const run = [
  {
    label: "Scope",
    body: "Restate the question and set the standard a source has to meet.",
  },
  {
    label: "Gather",
    body: "Collect the primary documents and the reporting that checked them.",
  },
  {
    label: "Compare",
    body: "Line claims up against each other and mark where they conflict.",
  },
  {
    label: "Return",
    body: "Write a short brief, with every claim still attached to its source.",
  },
];

export function Agents() {
  return (
    <Section id="about" bordered>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="max-w-[15ch] text-balance text-[clamp(2rem,3.7vw,3rem)] font-medium leading-[1.06] tracking-[-0.032em]">
            Research should go further.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.65] text-ink/60">
            Search answers one question at a time. Real research is a loop:
            search, read, notice a contradiction, go back, narrow the question.
          </p>
          <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.65] text-ink/60">
            We are building toward agents that can run that loop themselves, for
            the questions that deserve more than one pass. They would work from
            the same source trail you can see, not a private summary of it.
          </p>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-dashed border-ink/15 bg-white/40 px-4 py-3.5">
            <ArrowUpRight
              className="mt-0.5 size-4 shrink-0 text-copper"
              aria-hidden="true"
            />
            <p className="max-w-[38ch] text-[12px] leading-relaxed text-ink/50">
              This is product direction, not a shipped feature. There is no
              release date for agents yet.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[24px] border border-mist bg-white/55">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-mist px-5 py-4">
            <p className="text-[11px] font-medium text-ink/55">Research run</p>
            <span className="rounded-full border border-copper/25 px-2.5 py-1 text-[10px] text-copper">
              Product direction
            </span>
          </div>

          <div className="px-5 pt-5">
            <p className="text-[10px] text-ink/50">The question it starts from</p>
            <p className="mt-1 max-w-[40ch] text-[15px] leading-snug text-ink/80">
              “Compare heat adaptation studies for a mid-size city and tell me
              where they disagree.”
            </p>
          </div>

          <ol className="mt-6 space-y-0 px-5">
            {run.map((step, index) => (
              <li key={step.label} className="relative flex gap-4 pb-6 last:pb-0">
                {index < run.length - 1 ? (
                  <span
                    className="absolute left-[9px] top-6 h-full w-px bg-mist"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 mt-0.5 flex size-[19px] shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white">
                  <CircleDashed
                    className="size-2.5 text-ink/45"
                    aria-hidden="true"
                  />
                </span>
                <div className="pb-0.5">
                  <p className="text-[12px] font-medium text-ink/75">
                    {step.label}
                  </p>
                  <p className="mt-0.5 max-w-[42ch] text-[12px] leading-relaxed text-ink/55">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 border-t border-mist bg-paper/70 px-5 py-4">
            <p className="text-[10px] font-medium text-ink/55">
              What comes back
            </p>
            <div className="mt-2 rounded-xl border border-ink/[0.06] bg-white/70 p-3">
              <p className="text-[12px] leading-snug text-ink/70">
                A two-page brief: what the studies agree on, the three places
                they don't, and a link to the original document behind each
                sentence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
