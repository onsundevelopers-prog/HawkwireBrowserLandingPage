import { useState } from "react";
import { Check, CircleDashed, Minus } from "lucide-react";
import { sampleSources } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Section } from "./section";

const stateStyles = {
  found: {
    icon: Check,
    className: "text-verdigris",
    label: "Found",
  },
  unclear: {
    icon: CircleDashed,
    className: "text-copper",
    label: "Unclear",
  },
  missing: {
    icon: Minus,
    className: "text-ink/50",
    label: "Not found",
  },
} as const;

export function SourceIntelligence() {
  const [selectedId, setSelectedId] = useState(sampleSources[0].id);
  const selected =
    sampleSources.find((source) => source.id === selectedId) ?? sampleSources[0];

  return (
    <Section id="features" bordered>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="max-w-[18ch] text-balance text-[clamp(2rem,3.7vw,3rem)] font-medium leading-[1.06] tracking-[-0.032em]">
            Better sources. Better understanding.
          </h2>
          <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.65] text-ink/60">
            Every result opens the same question: who is behind this, and how
            would I know? HawkWire answers with a few plain checks before you
            commit to reading.
          </p>
        </div>
        <p className="max-w-[30ch] text-[12.5px] leading-relaxed text-ink/55 md:text-right">
          Sample sources from a preview search. Pick one to inspect it.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-[24px] border border-mist bg-white/45">
        <div className="grid md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="min-w-0 border-b border-mist md:border-b-0 md:border-r">
            <ul
              aria-label="Sample sources"
              className="flex snap-x gap-2 overflow-x-auto px-3 py-3 [scrollbar-width:none] md:block md:overflow-visible md:p-0"
            >
              {sampleSources.map((source, index) => {
                const isSelected = source.id === selected.id;

                return (
                  <li
                    key={source.id}
                    className="w-[15.5rem] shrink-0 snap-start md:w-auto md:shrink"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(source.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex h-full w-full gap-2.5 rounded-xl border p-3 text-left transition-colors md:h-auto md:gap-3 md:rounded-none md:border-x-0 md:border-t-0 md:border-b md:border-mist/70 md:px-5 md:py-4",
                        isSelected
                          ? "border-verdigris/30 bg-paper"
                          : "border-mist/80 bg-white/30 md:border-transparent md:hover:bg-white/60",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 font-mono text-[10px] tabular-nums",
                          isSelected ? "text-verdigris" : "text-ink/45",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10.5px] text-ink/55">
                          {source.kind}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block text-[13.5px] leading-snug",
                            isSelected ? "text-ink" : "text-ink/65",
                          )}
                        >
                          {source.title}
                        </span>
                        <span className="mt-1 block truncate font-mono text-[10px] text-ink/50">
                          {source.domain}
                        </span>
                      </span>
                      {source.checks.some((check) => check.state === "missing") ? (
                        <span className="mt-1 flex shrink-0 items-center gap-1 text-[9.5px] text-copper">
                          <span
                            className="size-1 rounded-full bg-copper"
                            aria-hidden="true"
                          />
                          Missing detail
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0 p-5 sm:p-7" aria-live="polite">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-verdigris/25 px-2.5 py-1 text-[10.5px] text-verdigris">
                {selected.kind}
              </span>
              <span className="font-mono text-[10.5px] text-ink/50">
                {selected.domain}
              </span>
            </div>

            <h3 className="mt-4 text-[20px] font-medium leading-snug tracking-[-0.015em] sm:text-[23px]">
              {selected.title}
            </h3>
            <p className="mt-3 max-w-[58ch] text-[13.5px] leading-[1.65] text-ink/55">
              {selected.summary}
            </p>

            <dl className="mt-6 grid gap-x-6 gap-y-3 border-t border-mist pt-5 text-[12px] sm:grid-cols-3">
              <div>
                <dt className="text-ink/50">Published</dt>
                <dd className="mt-0.5 text-ink/70">{selected.published}</dd>
              </div>
              <div>
                <dt className="text-ink/50">Author</dt>
                <dd className="mt-0.5 text-ink/70">{selected.author}</dd>
              </div>
              <div>
                <dt className="text-ink/50">Citations</dt>
                <dd className="mt-0.5 text-ink/70">{selected.citations}</dd>
              </div>
            </dl>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {selected.checks.map((check) => {
                const state = stateStyles[check.state];
                const Icon = state.icon;

                return (
                  <li
                    key={check.label}
                    className="rounded-xl border border-ink/[0.06] bg-paper/60 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        className={cn("size-3.5", state.className)}
                        aria-hidden="true"
                      />
                      <span className="text-[12px] font-medium text-ink/75">
                        {check.label}
                      </span>
                      <span className="sr-only">: {state.label}</span>
                    </div>
                    <p className="mt-1 pl-[22px] text-[11px] leading-relaxed text-ink/55">
                      {check.detail}
                    </p>
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 text-[11px] leading-relaxed text-ink/55">
              These checks describe the page, not whether its conclusions are
              right. A dated, cited source can still be wrong.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
