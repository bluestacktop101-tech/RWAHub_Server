import { motion } from "framer-motion";

interface SectionHeaderProps {
  tag: string;
  title: string;
  highlight: string;
  description?: string;
}

export default function SectionHeader({ tag, title, highlight, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="text-left mb-10 md:mb-12 max-w-3xl"
    >
      <span className="inline-block text-lg text-foreground mb-4">
        {tag}
      </span>
      <h1 className="section-heading text-foreground">
        {title}{" "}
        <span className="text-gradient-primary">{highlight}</span>
      </h1>
      {description && (
        <p className="mt-5 text-foreground max-w-3xl text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
