import React from 'react';
import { Briefcase, Users, Megaphone, Palette, CheckCircle2, Activity, FlaskConical } from 'lucide-react';
import SectionHeading from './SectionHeading';

const research = {
  title: "ECG-Based Cardiovascular Classification",
  org: "Independent Research",
  subtitle: "Multi-Branch CNN · MIT-BIH Arrhythmia Dataset",
  duration: "Apr 2026 – May 2026",
  details: [
    "Developed a Multi-Branch CNN (MB-CNN) for ECG classification on the MIT-BIH Arrhythmia dataset to detect cardiovascular abnormalities.",
    "Enabled multi-scale feature extraction to improve detection of diverse cardiovascular abnormalities and ECG patterns.",
    "Built a Python signal-processing pipeline using WFDB, Z-score normalization and Pan–Tompkins R-peak detection.",
    "Implemented heartbeat segmentation and STFT-based time-frequency spectrograms for feature extraction.",
    "Achieved 98.31% test accuracy and a 0.98 weighted F1-score, outperforming 1D-CNN and 2D-CNN baselines.",
    "Compared 1D-CNN, 2D-CNN and MB-CNN using precision, recall, F1-score and confusion-matrix analysis.",
  ],
  metrics: [
    { value: "98.31%", label: "Test accuracy" },
    { value: "0.98", label: "Weighted F1" },
    { value: "MB-CNN", label: "Architecture" },
  ],
  tags: ["Python", "PyTorch", "WFDB", "Pan–Tompkins", "STFT", "CNN", "Signal Processing"],
};

const internship = {
  title: "Full Stack Developer Intern",
  company: "Techronyx Solutions Pvt. Ltd.",
  location: "Pune, India",
  duration: "Aug 2025 – Nov 2025",
  color: "from-blue-500 to-cyan-500",
  details: [
    "Built end-to-end features using Node.js/Express, React, and relational database models, deployed on AWS/Azure.",
    "Designed REST APIs with JWT authentication, schema-based validation, centralized error handling, and clean separation of UI and logic.",
    "Optimized React performance using memoization, code splitting, and lazy loading to improve rendering efficiency.",
    "Implemented client-side caching, optimistic updates, and background refetching for responsive, real-time UI updates.",
    "Identified and fixed bugs across UI, API, and database layers, delivering reliable production fixes with regression testing.",
    "Developed 15+ automated API/UI tests to validate core features, edge cases, and failure scenarios and prevent regressions.",
  ],
  tags: ["Node.js", "Express", "React", "REST APIs", "JWT", "AWS / Azure", "Testing"],
};

const otherRoles = [
  {
    title: "Technical Head",
    company: "Rotaract Club",
    sub: "IIITM Gwalior",
    icon: <Users size={20} />,
    duration: "2023 – Present",
    badge: "Leadership",
    badgeColor: "bg-green-500/20 text-green-300 border-green-500/30",
    color: "from-green-500 to-teal-500",
    dotColor: "bg-green-500",
    details: [
      "Led full-stack web development initiatives and delivered technical workshops on modern JavaScript frameworks.",
      "Built and managed event websites using React.js with performance optimization.",
      "Created interactive UI/UX experiences using GSAP and Locomotive Scroll.",
    ],
  },
  {
    title: "Media Cell Head",
    company: "EEE Department",
    sub: "IIITM Gwalior",
    icon: <Megaphone size={20} />,
    duration: "2023 – Present",
    badge: "Leadership",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    color: "from-amber-500 to-orange-500",
    dotColor: "bg-amber-500",
    details: [
      "Drove cross-platform digital content strategy and automated outreach workflows.",
      "Expanded the department's online presence and community engagement.",
    ],
  },
  {
    title: "Design Team Lead",
    company: "Infotsav",
    sub: "Annual Tech Festival",
    icon: <Palette size={20} />,
    duration: "2024 – 2025",
    badge: "Leadership",
    badgeColor: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    color: "from-purple-500 to-pink-500",
    dotColor: "bg-purple-500",
    details: [
      "Led a 12-member design team and data-driven festival campaigns.",
      "Increased event attendance by 18% through coordinated creative planning and targeted outreach.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 bg-slate-900/40">
      <div className="max-w-5xl mx-auto">

        <SectionHeading
          index="02"
          eyebrow="Journey"
          title="Experience &"
          highlight="Research"
          subtitle="Professional engineering experience and deep-learning research, alongside leadership roles across campus clubs and events."
          accent="blue"
        />

        {/* ── Featured: Professional Internship ── */}
        <div data-reveal className="mb-8">
          <div className="relative bg-gradient-to-br from-blue-900/40 via-slate-800/80 to-cyan-900/20 border border-blue-500/30 rounded-3xl p-8 overflow-hidden group hover:border-blue-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            {/* Top shimmer */}
            <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

            <div className="relative z-10">
              {/* Header row */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/30">
                    <Briefcase size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-bold tracking-wide">
                        PROFESSIONAL
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white">{internship.title}</h3>
                    <p className="text-sm text-blue-300 font-semibold">
                      {internship.company} · {internship.location}
                    </p>
                  </div>
                </div>
                <span className="px-4 py-2 bg-slate-700/70 border border-slate-600 text-gray-300 rounded-xl text-sm font-medium">
                  {internship.duration}
                </span>
              </div>

              {/* Bullet points */}
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-6">
                {internship.details.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed">
                    <CheckCircle2 size={15} className="text-blue-400 flex-shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {internship.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-500/10 border border-blue-500/25 text-blue-300 rounded-full text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Featured: Research Experience ── */}
        <div data-reveal className="mb-8">
          <div className="gradient-border relative bg-gradient-to-br from-cyan-900/30 via-slate-800/80 to-sky-900/20 border border-cyan-500/30 rounded-3xl p-8 overflow-hidden group hover:border-cyan-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
            {/* Top shimmer */}
            <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

            <div className="relative z-10">
              {/* Header row */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 shadow-lg shadow-cyan-500/30">
                    <Activity size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full text-xs font-bold tracking-wide">
                        <FlaskConical size={11} /> RESEARCH
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white">{research.title}</h3>
                    <p className="text-sm text-cyan-300 font-semibold">
                      {research.subtitle}
                    </p>
                  </div>
                </div>
                <span className="px-4 py-2 bg-slate-700/70 border border-slate-600 text-gray-300 rounded-xl text-sm font-medium">
                  {research.duration}
                </span>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-6 stagger">
                {research.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-slate-700/70 bg-slate-800/50 p-4 text-center transition-colors hover:border-cyan-500/40">
                    <div className="agt agt-cyan text-2xl font-black">{m.value}</div>
                    <div className="mt-1 text-xs text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Bullet points */}
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-6">
                {research.details.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed">
                    <CheckCircle2 size={15} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {research.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 rounded-full text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider label */}
        <div data-reveal className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-slate-700" />
          <span className="text-xs text-gray-500 uppercase tracking-widest font-medium px-3">
            Leadership &amp; Community
          </span>
          <div className="flex-1 h-px bg-slate-700" />
        </div>

        {/* ── Other Roles: 3-col grid ── */}
        <div data-reveal className="grid md:grid-cols-3 gap-5">
          {otherRoles.map((role, index) => (
            <div
              key={index}
              className="bg-slate-800/60 border border-slate-700 hover:border-slate-500 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 group"
            >
              {/* Icon + badge */}
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${role.color} text-white shadow-md`}>
                  {role.icon}
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${role.badgeColor}`}>
                  {role.badge}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-white mb-0.5">{role.title}</h3>
              <p className={`text-xs font-semibold mb-0.5 text-transparent bg-clip-text bg-gradient-to-r ${role.color}`}>
                {role.company}
              </p>
              <p className="text-xs text-gray-500 mb-1">{role.sub}</p>
              <span className="inline-block text-xs text-gray-500 bg-slate-700/60 px-2.5 py-1 rounded-full mb-4">
                {role.duration}
              </span>

              {/* Bullets */}
              <ul className="space-y-2">
                {role.details.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-400 leading-relaxed">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${role.dotColor}`} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
