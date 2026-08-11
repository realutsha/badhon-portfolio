import React from "react";

interface ContestItem {
  name: string;
  session: string;
  status: string;
  focus: string;
}

const CONTESTS: ContestItem[] = [
  {
    name: "Take-Off Programming Contest",
    session: "Fall 2022",
    status: "Participant",
    focus: "Foundational algorithmic problem solving & data structures competition",
  },
  {
    name: "Unlock the Algorithm Programming Contest",
    session: "Spring 2024",
    status: "Participant",
    focus: "Advanced problem solving, algorithmic optimization & competitive coding",
  },
];

export default function Contests() {
  return (
    <section
      id="contests"
      aria-label="06 Competitive Programming and Contests"
      className="relative w-full py-20 md:py-28 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-[rgba(13,17,23,0.1)] gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
              06 — CONTESTS
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-normal tracking-tight text-[#0d1117] mt-2">
              Competitions
            </h2>
          </div>
          <p className="font-mono text-xs text-[#57606a] uppercase tracking-wider max-w-xs">
            University algorithmic problem-solving contests.
          </p>
        </div>

        {/* Compact List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">
          {CONTESTS.map((contest, index) => (
            <div
              key={contest.name}
              className="p-6 md:p-8 rounded-2xl bg-white/60 backdrop-blur-xs border border-[rgba(13,17,23,0.08)] hover:border-[rgba(13,17,23,0.2)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[rgba(13,17,23,0.06)]">
                  <span className="font-mono text-xs text-[#57606a]">
                    0{index + 1}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#edf5ff] text-[#0d1117] border border-[rgba(13,17,23,0.08)] font-medium">
                    {contest.session}
                  </span>
                </div>

                <h3 className="font-sans text-lg font-medium text-[#0d1117] mt-4 mb-2">
                  {contest.name}
                </h3>
                <p className="text-sm text-[#57606a] leading-relaxed">
                  {contest.focus}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[rgba(13,17,23,0.04)] flex items-center justify-between font-mono text-xs text-[#57606a]">
                <span>Status</span>
                <span className="text-[#0d1117] font-medium">{contest.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
