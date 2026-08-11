import React from "react";

export default function About() {
  return (
    <section
      id="about"
      aria-label="About Badhon Hossain"
      className="relative w-full py-24 md:py-32 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Metadata Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
                PROFILE OVERVIEW
              </span>
            </div>
            <h2 className="font-sans text-3xl md:text-4xl font-normal tracking-tight text-[#0d1117] leading-tight">
              Software engineering &amp; organizational discipline.
            </h2>

            <div className="mt-8 pt-8 border-t border-[rgba(13,17,23,0.08)] font-mono text-xs text-[#57606a] space-y-4">
              <div>
                <span className="block uppercase tracking-wider text-[#0d1117] font-medium">
                  Education
                </span>
                <p className="mt-1 font-sans text-sm text-[#24292f]">
                  Bachelor of Science in Computer Science &amp; Engineering
                </p>
                <p className="text-xs text-[#57606a]">
                  Daffodil International University
                </p>
                <p className="text-xs text-[#57606a]">June 2022 – June 2026</p>
              </div>

              <div>
                <span className="block uppercase tracking-wider text-[#0d1117] font-medium">
                  Location
                </span>
                <p className="font-sans text-sm text-[#24292f]">
                  Daffodil Smart City, Ashulia, Savar, Dhaka, Bangladesh
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Statement */}
          <div className="lg:col-span-8 lg:pl-6 space-y-6">
            <p className="font-sans text-xl md:text-2xl lg:text-3xl font-light leading-relaxed md:leading-relaxed text-[#0d1117] tracking-tight">
              Motivated and adaptable Software Engineering graduate with strong
              communication, leadership, and organizational skills. Experienced
              in team coordination, event management, and technology-based
              problem solving.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-[#57606a] font-normal max-w-2xl">
              Seeking opportunities to contribute to business operations,
              management, and customer-focused roles while continuing to grow
              professionally across software development, data systems, and
              operational workflows.
            </p>

            <div className="pt-6 flex flex-wrap items-center gap-4">
              <a
                href="#skills"
                className="pill-button"
                aria-label="Jump to technical toolkit"
              >
                View Technical Toolkit →
              </a>
              <a
                href="mailto:sadrilbadhon@gmail.com"
                className="pill-button bg-transparent border-dashed border-[rgba(13,17,23,0.2)] text-[#0d1117]"
              >
                sadrilbadhon@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
