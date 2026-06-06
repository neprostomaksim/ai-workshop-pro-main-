import type { ReactNode, CSSProperties } from "react";

export function GlassCard({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`glass-card rounded-2xl p-6 md:p-8 ${className}`} style={style}>
      {children}
    </div>
  );
}
