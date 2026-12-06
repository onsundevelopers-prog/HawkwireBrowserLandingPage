import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { searchPreviews } from "@/lib/content";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const suggestions = searchPreviews.map((preview) => preview.query);

export function SearchDemo() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const result = submitted === null ? null : searchPreviews[submitted];

  function runSearch(value: string) {
    const index = searchPreviews.findIndex(
      (preview) => preview.query.toLowerCase() === value.toLowerCase(),
    );
    setSubmitted(index >= 0 ? index : 0);
  }

  return (
    <div className="relative mx-auto mt-12 w-full max-w-3xl sm:mt-14">
      <div className="absolute inset-x-10 -bottom-6 h-24 rounded-[40px] bg-verdigris/10 blur-2xl" />

      <div className="hw-window-shadow relative overflow-hidden rounded-[22px] border border-ink/[0.08] bg-[#FBFBF9]/90 backdrop-blur-2xl">
        <div className="flex h-11 items-center gap-3 border-b border-ink/[0.07] px-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-[10px] rounded-full border border-black/10 bg-[#FF5F57]" />
            <span className="size-[10px] rounded-full border border-black/10 bg-[#FEBC2E]" />
            <span className="size-[10px] rounded-full border border-black/10 bg-[#28C840]" />
          </div>
          <div className="mx-auto flex items-center gap-2 font-mono text-[10.5px] text-ink/55">
            <span className="size-1.5 rounded-full bg-verdigris/70" />
            HawkWire preview
          </div>
          <div className="w-12" aria-hidden="true" />
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (query.trim()) runSearch(query.trim());
          }}
          className="flex items-center gap-2.5 border-b border-ink/[0.07] px-3 py-3 sm:px-4"
        >
          <Search className="ml-1 size-4 shrink-0 text-ink/50" aria-hidden="true" />
          <label htmlFor="hero-search" className="sr-only">
            Ask HawkWire a question
          </label>
          <input
            ref={inputRef}
            id="hero-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask a question"
            autoComplete="off"
            spellCheck={false}
            className="h-9 min-w-0 flex-1 bg-transparent text-[14.5px] text-ink outline-none placeholder:text-ink/50"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSubmitted(null);
                inputRef.current?.focus();
              }}
              className="grid size-7 shrink-0 place-items-center rounded-full text-ink/55 transition-colors hover:bg-ink/5 hover:text-ink"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
          <Button type="submit" size="sm" disabled={!query.trim()}>
            Search
          </Button>
        </form>

        <div className="min-h-[280px] bg-white/45">
          <AnimatePresence mode="wait" initial={false}>
            {result ? (
              <motion.div
                key={`result-${submitted}`}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="px-4 py-4 sm:px-5 sm:py-5"
                aria-live="polite"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="min-w-0 truncate font-mono text-[10.5px] text-ink/55">
                    {result.query}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    className="text-[11.5px] text-ink/55 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
                  >
                    Start over
                  </button>
                </div>

                <p className="mt-3 text-[14px] leading-[1.6] text-ink/80">
                  {result.overview}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {result.sources.map((source) => (
                    <li
                      key={source.title}
                      className="rounded-lg border border-ink/[0.07] bg-white/70 px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[10.5px] font-medium text-verdigris">
                          {source.type}
                        </span>
                        {source.flag ? (
                          <span className="rounded-full bg-copper/10 px-2 py-0.5 text-[10px] text-copper">
                            {source.flag}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-0.5 text-[13px] font-medium leading-snug text-ink/90">
                        {source.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-ink/55">
                        {source.domain}
                        <span className="mx-1.5 text-ink/20">/</span>
                        {source.meta}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-[10.5px] text-ink/50">
                  Sample results for a preview search, not a live query.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="px-4 py-5 sm:px-5"
                aria-live="polite"
              >
                <p className="text-[12px] text-ink/55">
                  Three questions to try
                </p>
                <div className="mt-3 flex flex-col items-start gap-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => {
                        setQuery(suggestion);
                        setSubmitted(index);
                      }}
                      className="group flex w-full items-start gap-2.5 rounded-lg border border-transparent px-2 py-1.5 text-left text-[13.5px] text-ink/70 transition-colors hover:border-ink/[0.07] hover:bg-white/70 hover:text-ink"
                    >
                      <span className="mt-[7px] size-1 shrink-0 rounded-full bg-ink/25 transition-colors group-hover:bg-verdigris" />
                      {suggestion}
                    </button>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-xl border border-dashed border-ink/10 px-3.5 py-3">
                  <span
                    className={cn(
                      "mt-0.5 shrink-0 font-mono text-[10px] text-ink/50",
                    )}
                  >
                    ↵
                  </span>
                  <p className="text-[12px] leading-relaxed text-ink/55">
                    Press Enter to see how a result opens up: the summary, its
                    sources, and what kind of page each one is.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-4 text-center text-[11px] text-ink/60">
        Product preview · sample results, not a live search
      </p>
    </div>
  );
}
