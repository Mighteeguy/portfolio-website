import React from "react";
import { motion } from "motion/react";
import { useRef, type PointerEvent } from "react";

const pursuits = [
  {
    eyebrow: "Build",
    title: "Robots in the real world",
    copy: "I like systems that leave the simulation, meet messy conditions, and still find a way forward.",
    accent: "coral",
  },
  {
    eyebrow: "Notice",
    title: "Images, interfaces, details",
    copy: "Digital art, photography, and design keep me paying attention to how an idea feels—not only whether it functions.",
    accent: "violet",
  },
  {
    eyebrow: "Race",
    title: "The line through a corner",
    copy: "Formula 1 and sim racing are precision, instinct, iteration, and a very satisfying tenth of a second.",
    accent: "lime",
  },
  {
    eyebrow: "Move",
    title: "A different kind of focus",
    copy: "Cycling and squash create the useful quiet where a stubborn problem often rearranges itself.",
    accent: "blue",
  },
];

function SpotlightCard({
  pursuit,
  index,
}: {
  pursuit: (typeof pursuits)[number];
  index: number;
}) {
  const card = useRef<HTMLElement>(null);

  const moveSpotlight = (event: PointerEvent<HTMLElement>) => {
    const bounds = card.current?.getBoundingClientRect();
    const element = card.current;
    if (!bounds || !element) return;
    element.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <motion.article
      ref={card}
      className={`pursuit-card pursuit-${pursuit.accent}`}
      data-reveal
      onPointerMove={moveSpotlight}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28, delay: index * 0.015 }}
    >
      <div className="pursuit-glow" aria-hidden="true" />
      <p className="pursuit-eyebrow">{pursuit.eyebrow}</p>
      <h3>{pursuit.title}</h3>
      <p>{pursuit.copy}</p>
      <span className="pursuit-orbit" aria-hidden="true" />
    </motion.article>
  );
}

export default function ExperienceCards() {
  const heading = "I keep a few kinds of curiosity in motion.".split(" ");

  return (
    <section
      id="curiosity"
      className="experience-section"
      aria-labelledby="experience-heading"
    >
      <div className="shell experience-heading">
        <p className="section-tag">What keeps me interested</p>
        <h2 id="experience-heading" aria-label={heading.join(" ")} data-reveal>
          {heading.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              aria-hidden="true"
              whileHover={{ y: -5, color: "var(--rind)" }}
              transition={{ duration: 0.18 }}
            >
              {word}{" "}
            </motion.span>
          ))}
        </h2>
      </div>
      <div className="shell pursuit-grid">
        {pursuits.map((pursuit, index) => (
          <SpotlightCard key={pursuit.title} pursuit={pursuit} index={index} />
        ))}
      </div>
    </section>
  );
}
