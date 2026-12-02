import clsx from "clsx";
import { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  heading,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  heading: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <Reveal>
        <h2
          className={clsx(
            "font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-balance",
            tone === "dark" ? "text-navy" : "text-white"
          )}
        >
          {heading}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.1}>
          <p
            className={clsx(
              "mt-5 text-lg leading-relaxed",
              tone === "dark" ? "text-navy/70" : "text-white/70"
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
