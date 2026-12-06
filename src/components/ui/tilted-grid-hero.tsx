import * as React from "react";
import { cn } from "@/lib/utils";

type TiltedGridHeroProps = {
  /** Image sources. Any valid CSS background-image URL works, including SVG data URIs. */
  images: string[];
  /** Seconds of drift per loop, scaled up for a calm pace. */
  speed?: number;
  /** Tile height in CSS pixels. */
  tileHeight?: number;
  aspectRatio?: number;
  gap?: number;
  /** Maximum tilt of the plane, in degrees. */
  axis?: number;
  /** Edge warp of the tiles, in degrees at the extremes. */
  curve?: number;
  /** Width of the horizontal fade at both edges, in percent. */
  fade?: number;
  children?: React.ReactNode;
  className?: string;
};

const MAX_ROWS = 9;

export function TiltedGridHero({
  images,
  speed = 4,
  tileHeight = 72,
  aspectRatio = 16 / 9,
  gap = 10,
  axis = 56,
  curve = 80,
  fade = 14,
  children,
  className,
}: TiltedGridHeroProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState({ width: 0, height: 0 });
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const tileWidth = Math.round(tileHeight * aspectRatio);
  const step = tileWidth + gap;
  const perSet = size.width > 0 ? Math.ceil(size.width / step) + 1 : 0;
  const trackWidth = perSet * step;
  const rows = size.height > 0
    ? Math.min(MAX_ROWS, Math.max(2, Math.ceil(size.height / (tileHeight + gap))))
    : 0;
  const loopSeconds = Math.max(16, speed * 12);
  const tileCount = perSet * 2;
  const warp = curve / 18;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("relative w-full overflow-hidden", className)}
    >
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          perspective: "1600px",
          opacity: size.width > 0 ? 1 : 0,
          maskImage: `linear-gradient(to right, transparent 0%, #000 ${fade}%, #000 ${100 - fade}%, transparent 100%)`,
          WebkitMaskImage: `linear-gradient(to right, transparent 0%, #000 ${fade}%, #000 ${100 - fade}%, transparent 100%)`,
        }}
      >
        <div
          className="absolute inset-0 origin-center"
          style={{
            transform: `rotateX(${axis * 0.42}deg) rotateZ(-1.4deg) scale(1.1)`,
            transformStyle: "preserve-3d",
          }}
        >
          {Array.from({ length: rows }, (_, row) => {
            const rowOffset = row % 2 === 0 ? 0 : gap * 0.5;
            const direction = row % 2 === 0 ? "normal" : "reverse";
            const duration = loopSeconds + row * 1.6;

            return (
              <div
                key={row}
                className="absolute left-0"
                style={{
                  top: row * (tileHeight + gap) + rowOffset,
                  height: tileHeight,
                  width: trackWidth * 2,
                }}
              >
                <div
                  className="flex will-change-transform"
                  style={{
                    width: trackWidth * 2,
                    height: tileHeight,
                    gap,
                    animation: `hw-drift ${duration}s linear infinite`,
                    animationDirection: direction,
                    animationPlayState: reducedMotion ? "paused" : "running",
                    ["--hw-shift" as string]: `${trackWidth}px`,
                  }}
                >
                  {Array.from({ length: tileCount }, (_, index) => {
                    const source =
                      images[(index + row * 3) % images.length] ?? images[0];
                    const position =
                      perSet > 1 ? (index % perSet) / (perSet - 1) - 0.5 : 0;

                    return (
                      <div
                        key={index}
                        className="shrink-0 rounded-[5px]"
                        style={{
                          width: tileWidth,
                          height: tileHeight,
                          backgroundImage: `url("${source}")`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          transform: `rotate(${(position * warp).toFixed(2)}deg)`,
                          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.16)",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {children ? (
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          {children}
        </div>
      ) : null}
    </div>
  );
}
