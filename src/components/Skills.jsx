import React from "react";
import { Code, Layers, Server, Database, Sparkles, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  {
    title: "Languages & CS",
    icon: <Code className="text-white" size={22} />,
    bg: "from-blue-500 to-cyan-500",
    pillStyle: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    skills: [
      "C++",
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "Go",
      "OOP",
      "Data Structures & Algorithms",
    ],
  },
  {
    title: "Frontend",
    icon: <Layers className="text-white" size={22} />,
    bg: "from-pink-500 to-purple-500",
    pillStyle: "bg-pink-500/10 text-pink-300 border-pink-500/30",
    skills: [
      "React",
      "Next.js (App Router / SSR / SSG)",
      "Redux Toolkit",
      "React Query",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    title: "Backend",
    icon: <Server className="text-white" size={22} />,
    bg: "from-indigo-500 to-blue-500",
    pillStyle: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
    skills: [
      "Node.js",
      "Express",
      "FastAPI",
      "REST APIs",
      "Prisma ORM",
      "Celery",
      "Authentication (JWT)",
      "Validation & Error Handling",
    ],
  },
  {
    title: "Data & Systems",
    icon: <Database className="text-white" size={22} />,
    bg: "from-green-500 to-emerald-500",
    pillStyle: "bg-green-500/10 text-green-300 border-green-500/30",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "SQL Analytics",
      "Data Modeling",
      "Distributed Systems",
      "Caching",
    ],
  },
  {
    title: "Generative AI & Retrieval",
    icon: <Sparkles className="text-white" size={22} />,
    bg: "from-violet-500 to-purple-600",
    pillStyle: "bg-violet-500/10 text-violet-300 border-violet-500/30",
    skills: [
      "Gemini",
      "LLM Integration",
      "RAG",
      "Document Parsing & Chunking",
      "Embeddings",
      "Vector Search",
      "MCP",
      "SSE Streaming",
    ],
  },
  {
    title: "Tools & Engineering",
    icon: <Wrench className="text-white" size={22} />,
    bg: "from-orange-500 to-red-500",
    pillStyle: "bg-orange-500/10 text-orange-300 border-orange-500/30",
    skills: [
      "Git / GitHub",
      "AWS",
      "Azure",
      "Docker",
      "CI/CD",
      "Automated Testing (API/UI)",
      "Debugging",
      "Code Reviews",
    ],
  },
];

// Flat list used by the scrolling ticker beneath the cards.
const ticker = [
  "C++", "Python", "TypeScript", "Go", "React", "Next.js", "Node.js",
  "Express", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Prisma",
  "Docker", "AWS", "Azure", "CI/CD", "Gemini", "RAG", "MCP", "Three.js",
  "PyTorch", "Celery", "Tailwind CSS",
];

const Skills = () => {
  return (
    <section id="skills" className="px-4 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Toolkit"
          title="Skills &"
          highlight="Expertise"
          subtitle="A comprehensive, production-tested toolkit for building intelligent, scalable web applications end to end."
          accent="purple"
        />

        {/* Skill Cards */}
        <div
          data-reveal
          className="grid grid-cols-1 gap-6 stagger sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((cat, index) => (
            <div
              key={index}
              className="lift group relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-800/50 p-6 backdrop-blur-md hover:border-slate-500 hover:shadow-2xl hover:shadow-black/30"
            >
              <div
                className={`absolute left-6 right-6 top-0 h-px bg-gradient-to-r ${cat.bg} opacity-60 transition-opacity group-hover:opacity-100`}
              />
              <div
                className={`absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${cat.bg} opacity-[0.07] blur-2xl transition-opacity duration-300 group-hover:opacity-20`}
              />

              <div className="relative z-10">
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${cat.bg} shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold leading-tight text-white">
                      {cat.title}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {cat.skills.length} skills
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className={`rounded-lg border px-3 py-1 text-xs font-medium transition-all hover:-translate-y-0.5 hover:brightness-125 ${cat.pillStyle}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scrolling ticker */}
        <div className="marquee-wrap relative mt-14 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-950 to-transparent" />
          <div className="marquee-track gap-3">
            {[...ticker, ...ticker].map((t, i) => (
              <span
                key={i}
                className="whitespace-nowrap rounded-full border border-slate-700 bg-slate-800/70 px-4 py-1.5 text-sm font-medium text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Tags */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <div className="rounded-full border border-yellow-500 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
            💡 Always Learning
          </div>
          <div className="rounded-full border border-green-500 bg-green-400/10 px-4 py-2 text-sm text-green-300">
            💬 Open to Collaborate
          </div>
          <div className="rounded-full border border-violet-500 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
            🤖 AI Enthusiast
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
