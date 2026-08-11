import React from "react";

interface CertificationItem {
  issuer: string;
  title: string;
  year?: string;
  focus: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    issuer: "AWS Academy",
    title: "AWS Academy Machine Learning Foundations",
    year: "2025",
    focus: "Cloud-based Machine Learning concepts, pipelines & model fundamentals",
  },
  {
    issuer: "BongoDev",
    title: "Deep Learning with Machine Learning",
    focus: "Neural network architectures, training methodologies & predictive modeling",
  },
  {
    issuer: "SkillJobs",
    title: "Networking & Support Engineering",
    focus: "Enterprise networking principles, hardware-software troubleshooting & operational support",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-label="04 Certifications and Continuous Learning"
      className="relative w-full py-24 md:py-32 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-[rgba(13,17,23,0.1)] gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
              04 — CERTIFICATIONS
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-normal tracking-tight text-[#0d1117] mt-2">
              Learning beyond the classroom
            </h2>
          </div>
          <p className="font-mono text-xs text-[#57606a] uppercase tracking-wider max-w-xs">
            Targeted training in machine learning, deep learning, and network engineering.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          {CERTIFICATIONS.map((cert, index) => (
            <div
              key={cert.title}
              className="p-8 rounded-2xl bg-white/60 backdrop-blur-xs border border-[rgba(13,17,23,0.08)] hover:border-[rgba(13,17,23,0.2)] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,17,23,0.06)]">
                  <span className="font-mono text-[0.6875rem] text-[#57606a] uppercase tracking-widest">
                    0{index + 1}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#edf5ff] text-[#0d1117] border border-[rgba(13,17,23,0.08)] font-medium">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="font-sans text-xl font-medium text-[#0d1117] mt-5 mb-3 leading-snug group-hover:text-[#1e3a8a] transition-colors">
                  {cert.title}
                </h3>

                <p className="text-sm text-[#57606a] leading-relaxed">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[rgba(13,17,23,0.04)] flex items-center justify-between font-mono text-xs text-[#57606a]">
                <span>Verified Curriculum</span>
                {cert.year ? (
                  <span className="text-[#0d1117] font-medium">{cert.year}</span>
                ) : (
                  <span>Completed</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
