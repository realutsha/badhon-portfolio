import React from "react";

export default function Footer() {
  return (
    <footer
      className="relative w-full py-12 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] bg-[#edf5ff] border-t border-[rgba(13,17,23,0.08)]"
      aria-label="Site Footer"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-[#57606a]">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#0d1117]" />
          <span className="text-[#0d1117] font-medium">Badhon Hossain</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <div className="text-center md:text-right">
          <span>Daffodil Smart City, Ashulia, Savar, Dhaka, Bangladesh</span>
        </div>

        <div>
          <a
            href="#hero"
            className="hover:text-[#0d1117] transition-colors uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-[#0d1117]"
            aria-label="Return to top of page"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
