import { FadeIn } from "./FadeIn";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  children,
  className = "",
  align = "center",
}: {
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <FadeIn className={`${align === "center" ? "text-center" : "text-left"} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{children}</h2>
    </FadeIn>
  );
}
