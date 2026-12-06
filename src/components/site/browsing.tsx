import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  History,
  Layers,
  ListChecks,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Section } from "./section";

const tabs = [
  { label: "Heat and cities", short: "Heat" },
  { label: "Source trail", short: "Trail" },
  { label: "Reading list", short: "Saved" },
] as const;

const trail = [
  {
    kind: "Peer-reviewed study",
    title: "Trade-offs between reflective roofs and urban tree canopy",
    domain: "buildingsandheat.example",
    note: "Measured surface temperature across 84 blocks.",
  },
  {
    kind: "Municipal report",
    title: "Surface temperature after three summers of street-tree planting",
    domain: "urbanclimate.example",
    note: "Local measurements, no independent review.",
  },
  {
    kind: "Correction",
    title: "Correction: canopy coverage figure, June 2023",
    domain: "urbanclimate.example",
    note: "Issued four months after publication.",
  },
  {
    kind: "News explainer",
    title: "The simple fix that isn't: painting roofs white",
    domain: "citydesk.example",
    note: "No publication date found.",
  },
];

const readingList = [
  {
    title: "Trade-offs between reflective roofs and urban tree canopy",
    kind: "Study",
    meta: "Added while reading about heat",
  },
  {
    title: "Microplastics in drinking water: exposure and open questions",
    kind: "Report",
    meta: "Added from a source trail",
  },
  {
    title: "A review of fasting strategies for endurance athletes",
    kind: "Review",
    meta: "Added last week",
  },
];

export function Browsing() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Section id="browsing" bordered>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="max-w-[19ch] text-balance text-[clamp(2rem,3.7vw,3rem)] font-medium leading-[1.06] tracking-[-0.032em]">
            The web, with the trail still attached.
          </h2>
          <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-ink/60">
            Most browsers forget how you arrived. HawkWire keeps the trail open
            beside the page: the study behind a claim, the report it came from,
            the correction issued a year later.
          </p>
        </div>
        <p className="max-w-[26ch] text-[12.5px] leading-relaxed text-ink/55 md:text-right">
          Interface preview. Switch tabs to see what stays open while you read.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-[22px] border border-ink/[0.07] bg-[#ECEDE9] shadow-[0_36px_90px_-42px_rgba(12,13,15,0.5),0_1px_0_0_rgba(255,255,255,0.7)_inset]">
        <div className="flex items-center gap-3 px-3 pt-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="size-[11px] rounded-full border border-black/10 bg-[#FF5F57]" />
            <span className="size-[11px] rounded-full border border-black/10 bg-[#FEBC2E]" />
            <span className="size-[11px] rounded-full border border-black/10 bg-[#28C840]" />
          </div>

          <div
            role="tablist"
            aria-label="Sample browser tabs"
            className="flex min-w-0 items-end gap-0.5 overflow-hidden"
          >
            {tabs.map((tab, index) => {
              const isActive = index === activeTab;

              return (
                <button
                  key={tab.label}
                  role="tab"
                  aria-label={tab.label}
                  aria-selected={isActive}
                  aria-controls="browser-panel"
                  id={`browser-tab-${index}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(index)}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                      event.preventDefault();
                      setActiveTab((current) =>
                        event.key === "ArrowRight"
                          ? (current + 1) % tabs.length
                          : (current - 1 + tabs.length) % tabs.length,
                      );
                    }
                  }}
                  className={cn(
                    "flex min-w-0 items-center gap-2 rounded-t-[10px] px-3 py-2 text-[11.5px] transition-colors",
                    isActive
                      ? "bg-[#F8F8F5] text-ink shadow-[0_-1px_0_rgba(0,0,0,0.06),1px_0_0_rgba(0,0,0,0.04),-1px_0_0_rgba(0,0,0,0.04)]"
                      : "text-ink/55 hover:bg-white/40 hover:text-ink/70",
                  )}
                >
                  {index === 0 ? (
                    <span className="size-1.5 shrink-0 rounded-full bg-verdigris/70" />
                  ) : null}
                  <span className="max-w-[7.5rem] truncate">
                    <span className="sm:hidden">{tab.short}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-black/[0.05] bg-[#F8F8F5] px-3 py-2">
          <div
            className="flex shrink-0 items-center gap-1 text-ink/45"
            aria-hidden="true"
          >
            <ArrowLeft className="size-4" />
            <ArrowRight className="size-4" />
            <RotateCcw className="ml-1 size-3.5" />
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-black/[0.06] bg-white px-2.5 py-1.5">
            <span
              className="size-1.5 shrink-0 rounded-full bg-verdigris"
              aria-hidden="true"
            />
            <span className="truncate font-mono text-[10.5px] text-ink/55">
              https://example.org/urban-heat-adaptation
            </span>
            <span className="ml-auto hidden shrink-0 rounded-full bg-ink/[0.04] px-2 py-0.5 text-[9px] text-ink/50 sm:inline">
              Sample page
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab(1)}
            className="hidden shrink-0 items-center gap-1.5 rounded-md border border-black/[0.06] bg-white px-2.5 py-1.5 text-[10.5px] text-ink/55 transition-colors hover:text-ink sm:flex"
          >
            <Layers className="size-3.5" aria-hidden="true" />
            Sources
            <span className="rounded-full bg-ink/[0.05] px-1.5 font-mono text-[9px]">
              {trail.length}
            </span>
          </button>
        </div>

        <div
          id="browser-panel"
          role="tabpanel"
          aria-labelledby={`browser-tab-${activeTab}`}
          className="min-h-[420px] bg-[#F8F8F5] p-4 sm:p-6"
        >
          {activeTab === 0 ? (
            <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_220px]">
              <article className="max-w-[62ch]">
                <p className="text-[10.5px] text-ink/55">Urban climate</p>
                <h3 className="mt-2 text-[24px] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[28px]">
                  What actually cools a city block
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ink/50">
                  Shade, surface material and airflow matter more than the
                  colour of a roof alone. The evidence is local, and it does not
                  travel well.
                </p>

                <div className="mt-5 space-y-4 text-[13px] leading-[1.7] text-ink/65">
                  <p>
                    Surface temperature falls most where trees provide
                    continuous canopy, particularly when the soil beneath them
                    stays wet.
                    <span className="ml-1.5 inline-flex size-4 items-center justify-center rounded-[4px] border border-verdigris/30 font-mono text-[9px] text-verdigris">
                      1
                    </span>
                  </p>
                  <p>
                    Reflective coatings lower roof temperature, but can push
                    heat into the street, and their effect on air temperature is
                    smaller than their effect on surfaces.
                    <span className="ml-1.5 inline-flex size-4 items-center justify-center rounded-[4px] border border-verdigris/30 font-mono text-[9px] text-verdigris">
                      2
                    </span>
                  </p>
                  <blockquote className="border-l-2 border-verdigris/60 pl-4 text-[14px] leading-relaxed text-ink/75">
                    Cooling is a design problem, not a paint problem.
                  </blockquote>
                  <p>
                    The municipal measurements cover three summers on the same
                    streets. They are useful for this city and say little about
                    a drier one.
                    <span className="ml-1.5 inline-flex size-4 items-center justify-center rounded-[4px] border border-verdigris/30 font-mono text-[9px] text-verdigris">
                      3
                    </span>
                  </p>
                </div>
              </article>

              <aside className="rounded-xl border border-black/[0.06] bg-white/70 p-4">
                <p className="flex items-center gap-1.5 text-[10.5px] font-medium text-ink/50">
                  <Layers className="size-3.5" aria-hidden="true" />
                  Sources on this page
                </p>
                <ul className="mt-3 space-y-3">
                  {trail.slice(0, 3).map((source) => (
                    <li key={source.title}>
                      <p className="text-[10px] text-verdigris">
                        {source.kind}
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-ink/70">
                        {source.title}
                      </p>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setActiveTab(1)}
                  className="mt-4 flex w-full items-center justify-between rounded-lg border border-black/[0.06] px-2.5 py-2 text-[10.5px] text-ink/55 transition-colors hover:bg-white hover:text-ink"
                >
                  Open the full trail
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </button>
              </aside>
            </div>
          ) : null}

          {activeTab === 1 ? (
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <History className="size-4 text-ink/50" aria-hidden="true" />
                <p className="text-[11px] text-ink/55">
                  Trail for “What actually cools a city block”
                </p>
              </div>
              <h3 className="mt-3 text-[24px] font-medium leading-tight tracking-[-0.02em]">
                Four sources behind the page
              </h3>
              <ol className="mt-5 space-y-2">
                {trail.map((source, index) => (
                  <li
                    key={source.title}
                    className="flex gap-3 rounded-xl border border-black/[0.06] bg-white/70 px-3.5 py-3"
                  >
                    <span className="mt-0.5 font-mono text-[10px] text-ink/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] text-verdigris">
                        {source.kind}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-ink/80">
                        {source.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[9.5px] text-ink/50">
                        {source.domain}
                      </p>
                      <p className="mt-1 text-[11px] text-ink/55">
                        {source.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {activeTab === 2 ? (
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <ListChecks className="size-4 text-ink/50" aria-hidden="true" />
                <p className="text-[11px] text-ink/55">Reading list</p>
              </div>
              <h3 className="mt-3 text-[24px] font-medium leading-tight tracking-[-0.02em]">
                Saved for later
              </h3>
              <ul className="mt-5 space-y-2">
                {readingList.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-black/[0.06] bg-white/70 px-3.5 py-3"
                  >
                    <span className="mt-0.5 rounded-full border border-ink/15 px-2 py-0.5 text-[9.5px] text-ink/55">
                      {item.kind}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] leading-snug text-ink/80">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[10.5px] text-ink/55">
                        {item.meta}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[10.5px] text-ink/50">
                The reading list is part of this preview. Syncing it between
                devices is planned.
              </p>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 text-[11px] text-ink/55">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-verdigris" aria-hidden="true" />
          In this preview: tabs, source trail, reading list
        </span>
        <span className="flex items-center gap-2">
          <span
            className="size-1.5 rounded-full bg-ink/20"
            aria-hidden="true"
          />
          Planned: reader mode, split panes, tab groups
        </span>
      </div>
    </Section>
  );
}
