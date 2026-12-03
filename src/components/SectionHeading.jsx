import React from "react";

// Shared, formal section heading with a monospace index number, an eyebrow
// label, a large gradient title and a short subtitle. Used across every
// section so the whole page reads as one designed system.
const gradientMap = {
  blue: "agt-blue",
  cyan: "agt-cyan",
  purple: "agt-purple",
  pink: "agt-pink",
  gold: "agt-gold",
};

const barMap = {
  blue: "from-blue-500 to-cyan-500",
  cyan: "from-cyan-400 to-sky-500",
  purple: "from-violet-500 to-fuchsia-500",
  pink: "from-pink-500 to-purple-500",
  gold: "from-amber-500 to-orange-500",
};

const SectionHeading = ({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
  accent = "blue",
  align = "center",
}) => {
  const centered = align === "center";
  return (
    <div
      data-reveal
      className={`mb-14 ${centered ? "text-center" : "text-left"}`}
    >
      <div
        className={`inline-flex items-center gap-3 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="font-mono text-sm font-bold text-slate-500">
          {index}
        </span>
        <span className="h-px w-8 bg-gradient-to-r from-slate-600 to-transparent" />
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
        <span className="text-white">{title} </span>
        <span className={`agt ${gradientMap[accent]}`}>{highlight}</span>
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base text-slate-400 sm:text-lg ${
            centered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {subtitle}
        </p>
      )}

      <div
        className={`mt-6 h-1 w-24 rounded-full bg-gradient-to-r ${barMap[accent]} bar-glow ${
          centered ? "mx-auto" : ""
        }`}
      />
    </div>
  );
};

export default SectionHeading;
