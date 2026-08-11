import React from "react";

export default function Leadership() {
  return (
    <section
      id="leadership"
      aria-label="05 Leadership and Community Activities"
      className="relative w-full py-24 md:py-32 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-[rgba(13,17,23,0.1)] gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
              05 — LEADERSHIP
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-normal tracking-tight text-[#0d1117] mt-2">
              Leadership &amp; community
            </h2>
          </div>
          <p className="font-mono text-xs text-[#57606a] uppercase tracking-wider max-w-xs">
            Student governance, large-scale event organization, and humanitarian relief coordination.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-12">
          {/* Vice President Card */}
          <div className="p-8 md:p-10 rounded-3xl bg-white/70 backdrop-blur-xs border border-[rgba(13,17,23,0.08)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,17,23,0.06)]">
                <span className="font-mono text-xs uppercase tracking-wider text-[#57606a]">
                  Aug 2025 – Present
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Current Leadership
                </span>
              </div>

              <h3 className="font-sans text-2xl font-medium text-[#0d1117] mt-5 mb-1">
                Vice President
              </h3>
              <p className="font-mono text-sm text-[#57606a] mb-6">
                DIU Pabna Student Association
              </p>

              <div className="space-y-3 pt-2 text-sm text-[#24292f]">
                <div className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#0d1117] mt-0.5">
                    →
                  </span>
                  <span>Leading overall club operations and strategic planning</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#0d1117] mt-0.5">
                    →
                  </span>
                  <span>Volunteer mobilization &amp; team coordination</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#0d1117] mt-0.5">
                    →
                  </span>
                  <span>End-to-end event management &amp; execution</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#0d1117] mt-0.5">
                    →
                  </span>
                  <span>Direct liaison for university-wide programme activities</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[rgba(13,17,23,0.06)] font-mono text-xs text-[#57606a]">
              Governance &amp; Executive Direction
            </div>
          </div>

          {/* Treasurer Card & Verified Metrics */}
          <div className="p-8 md:p-10 rounded-3xl bg-white/70 backdrop-blur-xs border border-[rgba(13,17,23,0.08)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,17,23,0.06)]">
                <span className="font-mono text-xs uppercase tracking-wider text-[#57606a]">
                  Aug 2024 – Jul 2025
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#edf5ff] text-[#57606a] border border-[rgba(13,17,23,0.08)]">
                  Completed Term
                </span>
              </div>

              <h3 className="font-sans text-2xl font-medium text-[#0d1117] mt-5 mb-1">
                Treasurer
              </h3>
              <p className="font-mono text-sm text-[#57606a] mb-6">
                DIU Pabna Student Association
              </p>

              {/* Exact CV Statistics */}
              <div className="grid grid-cols-3 gap-3 py-3 mb-6 border-y border-[rgba(13,17,23,0.06)] text-center">
                <div className="p-2">
                  <div className="font-sans text-2xl font-semibold text-[#0d1117]">
                    100+
                  </div>
                  <div className="font-mono text-[0.6875rem] text-[#57606a] uppercase">
                    Volunteers Led
                  </div>
                </div>
                <div className="p-2 border-x border-[rgba(13,17,23,0.06)]">
                  <div className="font-sans text-2xl font-semibold text-[#0d1117]">
                    +40%
                  </div>
                  <div className="font-mono text-[0.6875rem] text-[#57606a] uppercase">
                    Annual Events
                  </div>
                </div>
                <div className="p-2">
                  <div className="font-sans text-2xl font-semibold text-[#0d1117]">
                    +35%
                  </div>
                  <div className="font-mono text-[0.6875rem] text-[#57606a] uppercase">
                    Membership
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#24292f] leading-relaxed">
                Managed financial appropriations, budget accountability, and
                coordinated major regional association programmes.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-[rgba(13,17,23,0.06)] font-mono text-xs text-[#57606a]">
              Financial Administration &amp; Operations
            </div>
          </div>
        </div>

        {/* Major Community & Humanitarian Initiatives */}
        <div className="mt-12 p-8 md:p-10 rounded-3xl bg-white/50 border border-[rgba(13,17,23,0.08)]">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
              Major Initiatives
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Initiative 1: Tarunner Mohotsob */}
            <div className="space-y-3">
              <h4 className="font-sans text-lg font-medium text-[#0d1117]">
                Tarunner Mohotsob
              </h4>
              <p className="text-sm text-[#57606a] leading-relaxed">
                A multi-sport and cultural festival involving Cricket, Football,
                Mini marathon, Archery, and a live Band concert.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Cricket", "Football", "Marathon", "Archery", "Concert"].map(
                  (item) => (
                    <span
                      key={item}
                      className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-sm bg-[#edf5ff] text-[#0d1117]"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Initiative 2: Flood Relief Activities */}
            <div className="space-y-3">
              <h4 className="font-sans text-lg font-medium text-[#0d1117]">
                Flood Relief Coordination
              </h4>
              <p className="text-sm text-[#57606a] leading-relaxed">
                Coordinated emergency volunteer logistics, supply collection,
                and humanitarian relief distribution in flood-affected regions.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-sm bg-[#edf5ff] text-[#0d1117]">
                  Feni Relief
                </span>
                <span className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-sm bg-[#edf5ff] text-[#0d1117]">
                  Sylhet Relief
                </span>
              </div>
            </div>

            {/* Initiative 3: Campus-wide Tree Distribution */}
            <div className="space-y-3">
              <h4 className="font-sans text-lg font-medium text-[#0d1117]">
                Campus-Wide Tree Distribution
              </h4>
              <p className="text-sm text-[#57606a] leading-relaxed">
                Organized campus sustainability initiative promoting green
                canopy expansion and environmental awareness among university students.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-sm bg-[#edf5ff] text-[#0d1117]">
                  Campus Sustainability
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
