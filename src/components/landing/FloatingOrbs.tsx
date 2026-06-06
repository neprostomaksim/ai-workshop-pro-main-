import { motion } from "motion/react";

const orbs = [
  { color: "oklch(0.62 0.22 280 / 0.35)", size: 320, x: "10%", y: "20%", duration: 14 },
  { color: "oklch(0.84 0.16 90 / 0.18)", size: 260, x: "75%", y: "60%", duration: 18 },
  { color: "oklch(0.55 0.22 250 / 0.3)", size: 200, x: "60%", y: "15%", duration: 12 },
  { color: "oklch(0.62 0.22 280 / 0.25)", size: 180, x: "20%", y: "75%", duration: 16 },
];

export function FloatingOrbs({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: o.size,
            height: o.size,
            left: o.x,
            top: o.y,
            backgroundColor: o.color,
          }}
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: o.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
