import React from "react";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-label="03 Professional Experience"
      className="relative w-full py-24 md:py-32 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-[rgba(13,17,23,0.1)] gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
              03 — EXPERIENCE
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-normal tracking-tight text-[#0d1117] mt-2">
              Experience
            </h2>
          </div>
          <p className="font-mono text-xs text-[#57606a] uppercase tracking-wider max-w-xs">
            Current professional engagement &amp; industry training.
          </p>
        </div>

        {/* Experience Item Card */}
        <div className="pt-12">
          <div className="p-8 md:p-12 rounded-3xl bg-white/70 backdrop-blur-xs border border-[rgba(13,17,23,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Organization & Timeline */}
              <div className="lg:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#edf5ff] border border-[rgba(13,17,23,0.08)]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#0d1117]">
                    Current Role
                  </span>
                </div>

                <h3 className="font-sans text-2xl md:text-3xl font-medium text-[#0d1117]">
                  Goinnovior
                </h3>
                <p className="font-mono text-sm text-[#57606a]">
                  via SkillJobs Platform
                </p>

                <div className="pt-4 space-y-1 font-mono text-xs text-[#57606a]">
                  <div>May 2026 – Present</div>
                  <div>Dhaka, Bangladesh</div>
                </div>
              </div>

              {/* Right Column: Title & Nature of Engagement */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#57606a] block mb-1">
                    Designation
                  </span>
                  <h4 className="font-sans text-xl md:text-2xl font-normal text-[#0d1117]">
                    Networking &amp; Support Engineering Intern
                  </h4>
                </div>

                <p className="text-base text-[#24292f] leading-relaxed">
                  Engaged in technical networking foundations, systems support
                  workflows, and engineering maintenance tasks within an active
                  enterprise operational environment.
                </p>

                <div className="pt-2 flex flex-wrap gap-2">
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#edf5ff] border border-[rgba(13,17,23,0.08)] text-[#57606a]">
                    Network Support
                  </span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#edf5ff] border border-[rgba(13,17,23,0.08)] text-[#57606a]">
                    Systems Engineering
                  </span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#edf5ff] border border-[rgba(13,17,23,0.08)] text-[#57606a]">
                    Technical Troubleshooting
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
