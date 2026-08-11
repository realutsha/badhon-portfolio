import React from "react";

interface SkillCategory {
  id: string;
  category: string;
  skills: { name: string; note?: string }[];
}

const SKILL_GROUPS: SkillCategory[] = [
  {
    id: "prog",
    category: "Programming Languages",
    skills: [
      { name: "C" },
      { name: "C++" },
      { name: "Dart" },
      { name: "Python" },
      { name: "Java" },
    ],
  },
  {
    id: "front",
    category: "Frontend & Frameworks",
    skills: [
      { name: "React" },
      { name: "FastAPI" },
      { name: "Flutter" },
      { name: "Bootstrap" },
    ],
  },
  {
    id: "db",
    category: "Databases & Storage",
    skills: [
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
    ],
  },
  {
    id: "ai",
    category: "AI & Machine Learning",
    skills: [
      { name: "Machine Learning" },
      { name: "Generative AI" },
      { name: "LLMs" },
      { name: "NLP" },
    ],
  },
  {
    id: "tools",
    category: "Tools & Cloud Platforms",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "AWS", note: "Basic" },
      { name: "GCP", note: "Basic" },
    ],
  },
  {
    id: "prod",
    category: "Productivity & Office",
    skills: [
      { name: "MS Word" },
      { name: "Excel" },
      { name: "PowerPoint" },
    ],
  },
  {
    id: "soft",
    category: "Interpersonal & Operations",
    skills: [
      { name: "Communication" },
      { name: "Leadership" },
      { name: "Team Management" },
      { name: "Problem Solving" },
      { name: "Event Coordination" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="01 Skills and Technical Toolkit"
      className="relative w-full py-24 md:py-32 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-[rgba(13,17,23,0.1)] gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
              01 — SKILLS
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-normal tracking-tight text-[#0d1117] mt-2">
              Technical toolkit
            </h2>
          </div>
          <p className="font-mono text-xs text-[#57606a] uppercase tracking-wider max-w-xs">
            Practiced technologies, development frameworks &amp; operational competencies.
          </p>
        </div>

        {/* Categorical Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 pt-12">
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.id}
              className="p-6 md:p-8 rounded-2xl bg-white/60 backdrop-blur-xs border border-[rgba(13,17,23,0.08)] hover:border-[rgba(13,17,23,0.2)] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,17,23,0.06)]">
                  <span className="font-mono text-[0.6875rem] text-[#57606a] uppercase tracking-widest">
                    0{index + 1}
                  </span>
                  <span className="font-mono text-[0.6875rem] text-[#0d1117] uppercase tracking-widest">
                    {group.skills.length} Items
                  </span>
                </div>
                <h3 className="font-sans text-lg font-medium text-[#0d1117] mt-4 mb-5">
                  {group.category}
                </h3>

                <ul className="space-y-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between font-sans text-sm text-[#24292f]"
                    >
                      <span className="font-normal">{skill.name}</span>
                      {skill.note && (
                        <span className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-full bg-[#edf5ff] text-[#57606a] border border-[rgba(13,17,23,0.06)]">
                          {skill.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-[rgba(13,17,23,0.04)] flex items-center justify-between">
                <span className="font-mono text-[0.625rem] text-[#57606a]/70 uppercase tracking-widest">
                  Active Domain
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0d1117]/20 group-hover:bg-[#0d1117] transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
