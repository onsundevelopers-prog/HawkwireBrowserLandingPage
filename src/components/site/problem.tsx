import { Search } from "lucide-react";
import { Section } from "./section";

const buried = [
  {
    title: "10 fasting mistakes that stall progress",
    domain: "wellnesshub.example",
    meta: "Aggregator · rewritten from four other pages",
  },
  {
    title: "The complete guide to fasting for runners",
    domain: "runfasternow.example",
    meta: "Affiliate list · no author, no date",
  },
  {
    title: "Fasting: what the science actually says",
    domain: "healthdigest.example",
    meta: "Summary · cites a 2014 review of a 2009 study",
  },
];

export function Problem() {
  return (
    <Section bordered>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="max-w-[19ch] text-pretty text-[clamp(2rem,3.7vw,3rem)] font-medium leading-[1.06] tracking-[-0.032em]">
            The internet has information. Finding the right information is
            harder.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.65] text-ink/60">
            A results page ranks pages by how well they answer a query, not by
            whether the answer holds up. The study that settled the question and
            the page that repeated it look nearly identical in a list of links.
          </p>
          <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.65] text-ink/60">
            HawkWire keeps the difference visible, so the primary document
            doesn't disappear under ten rewrites of itself.
          </p>

          <dl className="mt-9 space-y-4 border-t border-mist pt-6 text-[13.5px]">
            {[
              [
                "The source that did the work",
                "methods, data, named authors",
              ],
              [
                "The reporting that checked it",
                "a byline, a date, people to call",
              ],
              [
                "The page that paraphrased both",
                "no trail back to either",
              ],
            ].map(([term, description]) => (
              <div key={term} className="flex gap-3">
                <dt className="w-[46%] shrink-0 font-medium text-ink/80">
                  {term}
                </dt>
                <dd className="text-ink/55">{description}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <div className="hw-hairline overflow-hidden rounded-[20px] border border-ink/[0.05] bg-white/70">
            <div className="flex items-center gap-2.5 border-b border-ink/[0.06] px-4 py-3">
              <Search className="size-3.5 text-ink/45" aria-hidden="true" />
              <span className="truncate font-mono text-[11px] text-ink/55">
                how does fasting affect endurance performance
              </span>
            </div>

            <div className="px-4 py-3">
              <p className="text-[10.5px] text-ink/45">Results 1–3 of 27</p>
              <ul className="mt-2 divide-y divide-ink/[0.05]">
                {buried.map((item) => (
                  <li key={item.title} className="py-3.5">
                    <p className="text-[14px] leading-snug text-ink/55">
                      {item.title}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-ink/45">
                      {item.domain}
                    </p>
                    <p className="mt-1 text-[11.5px] text-ink/50">
                      {item.meta}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-dashed border-ink/[0.08] px-4 py-2">
              <p className="text-[10.5px] text-ink/45">24 more results</p>
            </div>

            <div className="relative bg-paper/80 px-4 py-4">
              <span
                className="absolute inset-y-3 left-0 w-[2px] rounded-full bg-copper"
                aria-hidden="true"
              />
              <p className="pl-2 text-[10.5px] font-medium text-copper">
                The source all three results above describe
              </p>
              <div className="pl-2">
                <p className="mt-1.5 text-[14.5px] font-medium leading-snug text-ink">
                  Effects of time-restricted eating on endurance capacity
                </p>
                <p className="mt-1 font-mono text-[10px] text-ink/55">
                  endurancescience.example
                </p>
                <p className="mt-1.5 text-[11.5px] text-ink/50">
                  Randomised trial · 2019 · 42 participants · result 27
                </p>
              </div>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-ink/50">
            An illustration of a typical results page, not a capture of a live
            search.
          </p>
        </div>
      </div>
    </Section>
  );
}
