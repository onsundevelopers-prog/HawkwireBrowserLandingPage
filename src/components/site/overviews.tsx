import { Plus } from "lucide-react";
import { Section } from "./section";

const overviewSources = [
  {
    title: "Effects of time-restricted eating on endurance capacity",
    kind: "Peer-reviewed study",
    domain: "endurancescience.example",
  },
  {
    title: "Fasting strategies for endurance athletes",
    kind: "Systematic review",
    domain: "sportsnutritionreview.example",
  },
  {
    title: "Time-restricted eating and training adaptation",
    kind: "Peer-reviewed study",
    domain: "appliedphysiology.example",
    flag: "Conflicting result",
  },
  {
    title: "Why I fast before long runs",
    kind: "Personal blog",
    domain: "thelongrun.example",
    flag: "Undated",
  },
];

const expandable = [
  {
    title: "Where the sources agree",
    body: "Body mass tends to fall. Most trials find no clear loss of endurance capacity over the short term, and the effect shows up in both trained and recreational athletes.",
  },
  {
    title: "Where they disagree",
    body: "One review concludes that fasted training improves adaptation. Another finds the effect disappears once total energy intake is matched. Both stay in the overview instead of being averaged into one confident line.",
  },
  {
    title: "What is still unknown",
    body: "Whether the pattern is useful or safe across a full competitive season, and whether the body-mass loss includes lean mass, are unresolved in this set of sources.",
  },
];

export function Overviews() {
  return (
    <Section id="product" bordered>
      <div className="max-w-3xl">
        <h2 className="max-w-[20ch] text-balance text-[clamp(2rem,3.7vw,3rem)] font-medium leading-[1.06] tracking-[-0.032em]">
          Understand more. Without losing the source.
        </h2>
        <p className="mt-5 max-w-[56ch] text-[15.5px] leading-[1.65] text-ink/60">
          A summary is only useful if you can leave it. Every sentence in a
          HawkWire overview keeps a link to the source it came from, and the
          disagreements between sources stay in the text.
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
        <div className="rounded-[24px] border border-mist bg-white/60 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] font-medium text-ink/55">
              Sample overview
            </p>
            <p className="font-mono text-[10px] text-ink/45">
              fasting · endurance
            </p>
          </div>

          <h3 className="mt-4 text-[24px] font-medium leading-tight tracking-[-0.02em] sm:text-[30px]">
            What the trials say about fasting and endurance
          </h3>

          <div className="mt-5 space-y-4 text-[14.5px] leading-[1.7] text-ink/70">
            <p>
              Most trials in trained athletes find body mass falls without a
              measurable drop in endurance capacity over four to eight weeks.
              <a
                href="#overview-sources"
                aria-label="Source 1"
                className="ml-1 inline-flex size-4 translate-y-[-2px] items-center justify-center rounded-[4px] border border-verdigris/30 align-baseline font-mono text-[9px] text-verdigris no-underline transition-colors hover:bg-verdigris/10"
              >
                1
              </a>
            </p>
            <p>
              Performance effects appear to depend on where the eating window
              falls relative to training. Sessions in a fasted state produce
              more variable results than sessions after eating.
              <a
                href="#overview-sources"
                aria-label="Source 2"
                className="ml-1 inline-flex size-4 translate-y-[-2px] items-center justify-center rounded-[4px] border border-verdigris/30 align-baseline font-mono text-[9px] text-verdigris no-underline transition-colors hover:bg-verdigris/10"
              >
                2
              </a>
            </p>
            <p>
              At least one trial finds no meaningful difference between
              restricted and normal eating patterns at all.
              <a
                href="#overview-sources"
                aria-label="Source 3"
                className="ml-1 inline-flex size-4 translate-y-[-2px] items-center justify-center rounded-[4px] border border-verdigris/30 align-baseline font-mono text-[9px] text-verdigris no-underline transition-colors hover:bg-verdigris/10"
              >
                3
              </a>{" "}
              The trials are short, the samples are small, and none follows
              athletes through a full season.
              <a
                href="#overview-sources"
                aria-label="Source 4"
                className="ml-1 inline-flex size-4 translate-y-[-2px] items-center justify-center rounded-[4px] border border-verdigris/30 align-baseline font-mono text-[9px] text-verdigris no-underline transition-colors hover:bg-verdigris/10"
              >
                4
              </a>
            </p>
          </div>

          <div className="mt-7 divide-y divide-mist border-t border-mist">
            {expandable.map((item) => (
              <details key={item.title} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[13.5px] font-medium text-ink/75 transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
                  {item.title}
                  <Plus
                    className="size-4 shrink-0 text-ink/45 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[62ch] pb-4 pr-8 text-[13px] leading-[1.65] text-ink/50">
                  {item.body}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-5 text-[11px] leading-relaxed text-ink/55">
            An overview summarises what its sources say. It is not a verdict,
            and it does not replace reading the primary document.
          </p>
        </div>

        <div
          id="overview-sources"
          className="flex flex-col rounded-[24px] border border-mist bg-paper/70 p-5 sm:p-6"
        >
          <p className="text-[11px] font-medium text-ink/55">
            Sources in this overview
          </p>
          <ol className="mt-4 space-y-4">
            {overviewSources.map((source, index) => (
              <li key={source.title} className="flex gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[6px] border border-ink/10 font-mono text-[9.5px] text-ink/55">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] leading-snug text-ink/75">
                    {source.title}
                  </p>
                  <p className="mt-1 text-[10.5px] text-ink/55">
                    {source.kind}
                  </p>
                  <p className="font-mono text-[10px] text-ink/45">
                    {source.domain}
                  </p>
                  {source.flag ? (
                    <p className="mt-1 text-[10px] text-copper">{source.flag}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-auto border-t border-mist pt-4 text-[11px] leading-relaxed text-ink/55">
            Every claim keeps its number. Open a source to read the part the
            summary came from.
          </p>
        </div>
      </div>
    </Section>
  );
}
