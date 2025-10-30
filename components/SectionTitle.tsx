import { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
};

// SectionTitle provides a consistent animated heading block for each section.
export const SectionTitle = ({ eyebrow, title, description, align = "left" }: SectionTitleProps) => {
  return (
    <div className={`space-y-4 ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center rounded-full bg-accent/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-accent"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="font-display text-3xl font-semibold text-ink md:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-2xl text-base text-ink/70 md:text-lg"
        >
          {description}
        </motion.div>
      )}
    </div>
  );
};
