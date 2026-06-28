"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  hover?: boolean;
}

export function GlassCard({ children, className, strong = false, hover = false, ...props }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : undefined}
      {...props}
    >
      <Card 
        className={cn(
          "border-border/50",
          strong ? "glass-strong" : "glass", 
          hover && "hover:shadow-glass-hover transition-all duration-300",
          className
        )}
      >
        {children}
      </Card>
    </motion.div>
  );
}
