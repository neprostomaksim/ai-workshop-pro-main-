import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

export function GradientButton({
  children,
  size = "lg",
  href = "#cta",
  className = "",
  variant = "primary",
  target,
  rel,
  showArrow = false,
}: {
  children: ReactNode;
  size?: "md" | "lg";
  href?: string;
  className?: string;
  variant?: Variant;
  target?: string;
  rel?: string;
  showArrow?: boolean;
}) {
  const sizes = {
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  };

  const isPrimary = variant === "primary";

  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      whileHover={{ opacity: 0.92 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${
        sizes[size]
      } ${
        isPrimary
          ? "bg-white text-black"
          : "border border-white/10 bg-transparent text-white hover:bg-white/[0.04]"
      } ${className}`}
    >
      {children}
      {showArrow && <ArrowUpRight className="h-4 w-4 text-neutral-400" strokeWidth={1.5} />}
    </motion.a>
  );
}
