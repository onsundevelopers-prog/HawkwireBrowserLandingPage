import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import { heroTiles } from "@/lib/hero-tiles";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { SearchDemo } from "./search-demo";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bandY = useTransform(scrollYProgress, [0, 1], [0, 84]);

  const entrance = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate overflow-hidden pb-16 sm:pb-20"
    >
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[720px] overflow-hidden"
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: bandY }}
      >
        <div className="absolute inset-x-0 bottom-[46%] h-[420px] bg-[radial-gradient(58%_58%_at_50%_40%,rgba(44,110,99,0.13),transparent_72%)]" />
        <div className="absolute inset-x-[-5%] bottom-0 h-[480px] overflow-hidden">
          <TiltedGridHero
            images={heroTiles}
            speed={9}
            tileHeight={44}
            gap={7}
            axis={54}
            curve={22}
            fade={10}
            className="h-full w-full opacity-80 blur-[2px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "linear-gradient(to right, #F6F6F4 0%, rgba(246,246,244,0) 19%, rgba(246,246,244,0) 81%, #F6F6F4 100%)" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, #F6F6F4 0%, #F6F6F4 18%, rgba(246,246,244,0.32) 32%, rgba(246,246,244,0) 50%, rgba(246,246,244,0) 76%, rgba(246,246,244,0.85) 100%)" }}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[480px] bg-[radial-gradient(58%_52%_at_50%_38%,rgba(246,246,244,0.8),rgba(246,246,244,0.22)_58%,transparent_76%)]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent via-paper/70 to-paper" />
      </motion.div>

      <div className="mx-auto w-full max-w-6xl px-5 pt-24 sm:px-6 sm:pt-28 md:pt-36">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            {...entrance(0.02)}
            className="text-[clamp(2.9rem,7vw,5.4rem)] font-medium leading-[0.94] tracking-[-0.038em] text-ink"
          >
            Search beyond
            <br />
            the obvious.
          </motion.h1>

          <motion.p
            {...entrance(0.12)}
            className="mx-auto mt-7 max-w-[54ch] text-pretty text-[16.5px] leading-[1.62] text-ink/60 sm:text-[17.5px]"
          >
            HawkWire searches the open web and the primary record at once.
            Results arrive with their sources attached: what kind of page it is,
            when it was published, what it cites, and where it disagrees with
            the rest.
          </motion.p>

          <motion.div
            {...entrance(0.2)}
            className="mt-9 flex flex-col items-center justify-center gap-2.5 sm:flex-row"
          >
            <a
              href="#features"
              className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
            >
              Explore HawkWire
            </a>
            <a
              href="#how-it-works"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:w-auto",
              )}
            >
              See how it works
            </a>
          </motion.div>
        </div>

        <motion.div {...entrance(0.3)}>
          <SearchDemo />
        </motion.div>
      </div>
    </section>
  );
}
