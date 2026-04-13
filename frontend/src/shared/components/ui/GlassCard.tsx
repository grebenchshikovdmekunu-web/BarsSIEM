import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  pulsingBorder?: boolean;
}

export const GlassCard = ({
  children,
  className,
  pulsingBorder,
}: GlassCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className={cn(
        "relative rounded-2xl bg-bg-glass backdrop-blur-[20px] border border-border-glass p-5 transition-shadow",
        pulsingBorder &&
          "shadow-[0_0_20px_var(--accent-red)] border-accent-red/50 animate-pulse",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};
