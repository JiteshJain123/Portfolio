import React from 'react';
import { Trophy, Award, Zap, Users, Megaphone, Palette, Code2 } from 'lucide-react';
import SectionHeading from './SectionHeading';

const leadership = [
  {
    icon: <Code2 size={18} />,
    role: "Technical Head",
    org: "Rotaract Club",
    note: "Led full-stack initiatives and hands-on workshops on JavaScript, web development and deployment.",
    color: "from-green-500 to-teal-500",
  },
  {
    icon: <Megaphone size={18} />,
    role: "Media Cell Head",
    org: "EEE Department",
    note: "Led digital content strategy and outreach for the department's online presence.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <Palette size={18} />,
    role: "Design Team Lead",
    org: "Infotsav",
    note: "Led a 12-member design team and campaigns that increased event attendance by 18%.",
    color: "from-purple-500 to-pink-500",
  },
];

const achievements = [
  {
    icon: <Trophy size={36} />,
    iconBg: "from-yellow-500 to-amber-500",
    glow: "shadow-yellow-500/20",
    border: "border-yellow-500/25 hover:border-yellow-500/50",
    tag: "Smart India Hackathon 2025",
    tagColor: "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
    result: "Semi-Finalist",
    resultColor: "from-yellow-400 to-amber-400",
    description:
      "Delivered a production-ready full-stack web solution for a real-world government problem statement — advancing among top national teams out of thousands of participants across India.",
    stats: [
      { icon: <Users size={14} />, label: "National Competition" },
      { icon: <Zap size={14} />, label: "Full-Stack Solution" },
    ],
    accentLine: "from-yellow-500 to-amber-500",
  },
  {
    icon: <Award size={36} />,
    iconBg: "from-orange-500 to-red-500",
    glow: "shadow-orange-500/20",
    border: "border-orange-500/25 hover:border-orange-500/50",
    tag: "Amazon ML Challenge 2025",
    tagColor: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    result: "Quarter-Finalist",
    resultColor: "from-orange-400 to-red-400",
    description:
      "Advanced through competitive elimination rounds applying data-driven problem-solving and ML techniques under strict time constraints — ranked among top teams nationally.",
    stats: [
      { icon: <Users size={14} />, label: "Amazon Organised" },
      { icon: <Zap size={14} />, label: "ML / Data Science" },
    ],
    accentLine: "from-orange-500 to-red-500",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 px-4 bg-slate-800/40">
      <div className="max-w-5xl mx-auto">

        <SectionHeading
          index="05"
          eyebrow="Recognition"
          title="Achievements &"
          highlight="Leadership"
          subtitle="National-level competitive milestones alongside leadership roles across campus clubs and events."
          accent="gold"
        />

        {/* Cards */}
        <div data-reveal className="grid md:grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <div
              key={i}
              className={`relative bg-slate-800/70 border ${a.border} rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${a.glow} group overflow-hidden`}
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-8 right-8 h-px bg-gradient-to-r ${a.accentLine} opacity-50 group-hover:opacity-90 transition-opacity`} />

              {/* Background glow blob */}
              <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${a.iconBg} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />

              <div className="relative z-10">
                {/* Icon + tag */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${a.iconBg} text-white shadow-xl ${a.glow} group-hover:scale-110 transition-transform duration-300`}>
                    {a.icon}
                  </div>
                  <span className={`px-3 py-1.5 rounded-xl border text-xs font-semibold ${a.tagColor}`}>
                    {a.tag}
                  </span>
                </div>

                {/* Result title */}
                <h3 className={`text-3xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-r ${a.resultColor}`}>
                  {a.result}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-300 leading-relaxed mb-5">{a.description}</p>

                {/* Stats row */}
                <div className="flex items-center gap-4">
                  {a.stats.map((s, j) => (
                    <div key={j} className="flex items-center gap-1.5 text-xs text-gray-400">
                      <span className="text-gray-500">{s.icon}</span>
                      {s.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r ${a.accentLine} opacity-30 group-hover:opacity-60 transition-opacity`} />
            </div>
          ))}
        </div>

        {/* Leadership & Involvement */}
        <div data-reveal className="mt-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-slate-700" />
            <span className="text-xs text-gray-500 uppercase tracking-widest font-medium px-3">
              Leadership &amp; Involvement
            </span>
            <div className="flex-1 h-px bg-slate-700" />
          </div>

          <div className="grid sm:grid-cols-3 gap-4 stagger">
            {leadership.map((l) => (
              <div
                key={l.role}
                className="lift group rounded-2xl border border-slate-700/70 bg-slate-800/50 p-5 hover:border-slate-500"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${l.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}>
                    {l.icon}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">{l.role}</h4>
                    <p className={`text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r ${l.color}`}>
                      {l.org}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{l.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
