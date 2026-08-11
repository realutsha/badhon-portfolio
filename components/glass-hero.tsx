import React from "react";

export default function GlassHero() {
  return (
    <section
      id="hero"
      aria-label="Hero Introduction"
      className="relative isolate overflow-hidden min-w-[320px] h-[100dvh] min-h-[42rem] select-none bg-[#edf5ff] flex flex-col justify-between"
    >
      {/* 1. Base Portrait Layer (Static Hero Background) */}
      <div
        className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover pointer-events-none animate-hero-portrait z-0"
        style={{
          backgroundImage: "url('/images/Base_image_desktop.png')",
        }}
        aria-hidden="true"
      />

      {/* 2. Technical Grid Overlay */}
      <div
        className="absolute inset-0 w-full h-full hero-grid-overlay opacity-35 z-20 pointer-events-none"
        aria-hidden="true"
      >
        {Array.from({ length: 48 }).map((_, i) => (
          <div
            key={i}
            className="border-r border-b border-[rgba(180,205,235,0.45)]"
          />
        ))}
      </div>

      {/* 3. Minimal Navigation Bar */}
      <header
        className="relative z-40 w-full px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] pt-[max(2.5rem,env(safe-area-inset-top))] flex items-center justify-end animate-hero-nav"
      >
        {/* Navigation Links */}
        <nav
          className="flex items-center gap-5 sm:gap-7 lg:gap-9 font-mono text-[0.75rem] sm:text-[0.8125rem] uppercase tracking-wider text-[#57606a]"
          aria-label="Main Navigation"
        >
          <a
            href="#about"
            className="hover:text-[#0d1117] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d1117]"
          >
            About
          </a>
          <a
            href="#skills"
            className="hover:text-[#0d1117] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d1117]"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="hover:text-[#0d1117] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d1117]"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="hover:text-[#0d1117] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d1117]"
          >
            Experience
          </a>
          <a
            href="#more"
            className="hover:text-[#0d1117] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d1117]"
          >
            More
          </a>
          <a
            href="#contact"
            className="hover:text-[#0d1117] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d1117]"
          >
            Contact
          </a>
        </nav>
      </header>

      {/* 4. Hero Central Content / Bold "Badhon Hossain" Heading */}
      <div className="relative z-30 w-full px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] my-auto pointer-events-none">
        <div className="w-full max-w-xl lg:max-w-2xl text-left">
          <h1 className="font-sans font-bold text-[#0d1117] text-[clamp(2.75rem,10vw,7rem)] leading-[0.88] tracking-[-0.065em] select-none animate-hero-heading">
            <span className="block">Badhon</span>
            <span className="block">Hossain</span>
          </h1>
        </div>
      </div>

      {/* 5. Clean Hero Bottom Spacer */}
      <div
        className="relative z-40 w-full px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] pb-[max(2.5rem,env(safe-area-inset-bottom))] pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
