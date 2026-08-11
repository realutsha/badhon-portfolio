"use client";

import React, { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <section
      id="contact"
      aria-label="07 Contact Information"
      className="relative w-full py-24 md:py-36 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Headline & Intro */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
                07 — CONTACT
              </span>
              <h2 className="font-sans text-4xl md:text-6xl font-normal tracking-tight text-[#0d1117] mt-3 leading-[1.05]">
                Let&apos;s build something useful.
              </h2>
            </div>

            <p className="text-lg md:text-xl text-[#57606a] leading-relaxed max-w-lg font-light">
              Have an idea, opportunity, or project worth discussing? Let&apos;s
              connect and explore practical collaborations.
            </p>

            <div className="pt-4 flex items-center gap-4">
              <a
                href="mailto:sadrilbadhon@gmail.com"
                className="pill-button pill-button-dark"
                aria-label="Send email directly to Badhon Hossain"
              >
                Let&apos;s talk
              </a>
              <a
                href="tel:+8801753003886"
                className="pill-button bg-white text-[#0d1117]"
                aria-label="Call phone number +8801753003886"
              >
                Direct Call ↗
              </a>
            </div>
          </div>

          {/* Right Direct Contact Card */}
          <div className="lg:col-span-6">
            <div className="p-8 md:p-10 rounded-3xl bg-white/70 backdrop-blur-xs border border-[rgba(13,17,23,0.08)] space-y-8">
              {/* Email */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[rgba(13,17,23,0.06)] gap-2">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#57606a] block">
                    Email Address
                  </span>
                  <a
                    href="mailto:sadrilbadhon@gmail.com"
                    className="font-sans text-lg md:text-xl text-[#0d1117] hover:text-[#1e3a8a] transition-colors"
                  >
                    sadrilbadhon@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard("sadrilbadhon@gmail.com", "email")
                  }
                  className="font-mono text-xs px-3 py-1.5 rounded-full border border-[rgba(13,17,23,0.12)] bg-[#edf5ff] hover:bg-[#0d1117] hover:text-white transition-all text-[#0d1117] self-start sm:self-auto cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied === "email" ? "Copied ✓" : "Copy"}
                </button>
              </div>

              {/* Phone */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[rgba(13,17,23,0.06)] gap-2">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#57606a] block">
                    Phone / WhatsApp
                  </span>
                  <a
                    href="tel:+8801753003886"
                    className="font-sans text-lg md:text-xl text-[#0d1117] hover:text-[#1e3a8a] transition-colors"
                  >
                    +88 01753003886
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard("+8801753003886", "phone")
                  }
                  className="font-mono text-xs px-3 py-1.5 rounded-full border border-[rgba(13,17,23,0.12)] bg-[#edf5ff] hover:bg-[#0d1117] hover:text-white transition-all text-[#0d1117] self-start sm:self-auto cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copied === "phone" ? "Copied ✓" : "Copy"}
                </button>
              </div>

              {/* Location */}
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#57606a] block mb-1">
                  Location
                </span>
                <p className="font-sans text-base text-[#24292f]">
                  Daffodil Smart City, Ashulia, Savar, Dhaka, Bangladesh
                </p>
                <span className="font-mono text-xs text-[#57606a] block mt-1">
                  Timezone: GMT+6 (BST)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
