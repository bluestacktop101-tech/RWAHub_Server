import { motion } from "framer-motion";
import type { ReactNode } from "react";

type HomeSectionProps = {
  id?: string;
  tag: string;
  title: string;
  highlight?: string;
  description?: string;
  children: ReactNode;
  variant?: "default" | "muted" | "panel";
  className?: string;
};

export default function HomeSection({
  id,
  tag,
  title,
  highlight,
  description,
  children,
  variant = "default",
  className = "",
}: HomeSectionProps) {
  const bg =
    variant === "muted"
      ? "bg-[#f7f6f4]"
      : variant === "panel"
        ? "bg-[#f7f6f4]"
        : "bg-white";

  return (
    <section id={id} className={`section-padding ${bg} ${className}`}>
      <div className="page-frame">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <span className="inline-block text-lg text-foreground mb-4">
            {tag}
          </span>
          <h2 className="font-display text-[clamp(2rem,2.8vw,3.4rem)] font-bold text-foreground leading-[1.3]">
            {title}
            {highlight ? (
              <>
                {" "}
                <span className="text-gradient-primary">{highlight}</span>
              </>
            ) : null}
          </h2>
          {description ? (
            <p className="mt-5 text-lg text-foreground leading-relaxed max-w-3xl">
              {description}
            </p>
          ) : null}
        </motion.header>
        {children}
      </div>
    </section>
  );
}