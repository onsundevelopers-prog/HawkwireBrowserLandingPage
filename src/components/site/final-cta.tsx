import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Section } from "./section";

export function FinalCta() {
  return (
    <Section className="pb-20 pt-8 md:pb-28 md:pt-10">
      <div className="relative overflow-hidden rounded-[30px] bg-graphite px-6 py-20 text-center sm:px-12 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(70% 120% at 50% 118%, rgba(44,110,99,0.55) 0%, rgba(44,110,99,0.12) 42%, transparent 70%), radial-gradient(40% 60% at 100% 0%, rgba(176,112,74,0.14), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-paper/25 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-2xl">
          <p className="font-mono text-[10.5px] tracking-[0.02em] text-paper/55">
            HawkWire · pre-launch
          </p>
          <h2 className="mt-5 text-balance text-[clamp(2.4rem,5.4vw,4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-paper">
            Find more than just results.
          </h2>
          <p className="mx-auto mt-5 max-w-[44ch] text-pretty text-[15px] leading-[1.65] text-paper/55">
            A browser for people who read the source. There is no download yet;
            what you have seen here is the interface in progress.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
            <a
              href="#product"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full bg-paper text-ink hover:bg-white sm:w-auto",
              )}
            >
              Explore the preview
            </a>
            <a
              href="#how-it-works"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full border-paper/25 text-paper hover:border-paper/40 hover:bg-paper/10 sm:w-auto",
              )}
            >
              Read how it works
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
