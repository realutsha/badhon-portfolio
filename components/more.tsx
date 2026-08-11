"use client";

import React, { useState } from "react";

type TabType = "certificates" | "projects" | "content" | "activities";

export default function More() {
  const [activeTab, setActiveTab] = useState<TabType>("certificates");

  return (
    <section
      id="more"
      aria-label="Extended Portfolio Archive and Additional Records"
      className="relative w-full py-24 md:py-36 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-[rgba(13,17,23,0.1)] gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
              MORE — ARCHIVE &amp; EXTENSIONS
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-normal tracking-tight text-[#0d1117] mt-2">
              Curated archive
            </h2>
          </div>
          <p className="font-mono text-xs text-[#57606a] uppercase tracking-wider max-w-xs">
            Comprehensive index of credentials, system builds, writings, and community activities.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="pt-8 pb-10 flex flex-wrap items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("certificates")}
            className={`pill-button transition-all cursor-pointer ${
              activeTab === "certificates"
                ? "bg-[#0d1117] text-[#edf5ff] border-[#0d1117]"
                : "bg-white/70 text-[#57606a] hover:text-[#0d1117]"
            }`}
          >
            Certificates (3)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`pill-button transition-all cursor-pointer ${
              activeTab === "projects"
                ? "bg-[#0d1117] text-[#edf5ff] border-[#0d1117]"
                : "bg-white/70 text-[#57606a] hover:text-[#0d1117]"
            }`}
          >
            Projects (4)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("content")}
            className={`pill-button transition-all cursor-pointer ${
              activeTab === "content"
                ? "bg-[#0d1117] text-[#edf5ff] border-[#0d1117]"
                : "bg-white/70 text-[#57606a] hover:text-[#0d1117]"
            }`}
          >
            Content &amp; Notes
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("activities")}
            className={`pill-button transition-all cursor-pointer ${
              activeTab === "activities"
                ? "bg-[#0d1117] text-[#edf5ff] border-[#0d1117]"
                : "bg-white/70 text-[#57606a] hover:text-[#0d1117]"
            }`}
          >
            Extra Activities
          </button>
        </div>

        {/* Dynamic Tab Content Area */}
        <div className="p-6 md:p-12 rounded-3xl bg-white/70 backdrop-blur-xs border border-[rgba(13,17,23,0.08)]">
          {/* TAB 1: CERTIFICATES */}
          {activeTab === "certificates" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,17,23,0.06)]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
                  Official Certifications Record
                </span>
                <span className="font-mono text-xs text-[#0d1117]">
                  3 Verified
                </span>
              </div>

              <div className="divide-y divide-[rgba(13,17,23,0.06)]">
                <div className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-sans text-lg font-medium text-[#0d1117]">
                      AWS Academy Machine Learning Foundations
                    </h3>
                    <p className="font-mono text-xs text-[#57606a] mt-1">
                      Issued by AWS Academy • Cloud ML pipelines &amp; algorithmic foundations
                    </p>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#edf5ff] text-[#0d1117] border border-[rgba(13,17,23,0.08)] self-start md:self-auto">
                    2025
                  </span>
                </div>

                <div className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-sans text-lg font-medium text-[#0d1117]">
                      Deep Learning with Machine Learning
                    </h3>
                    <p className="font-mono text-xs text-[#57606a] mt-1">
                      Issued by BongoDev • Neural networks &amp; supervised/unsupervised modeling
                    </p>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#edf5ff] text-[#0d1117] border border-[rgba(13,17,23,0.08)] self-start md:self-auto">
                    Completed
                  </span>
                </div>

                <div className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-sans text-lg font-medium text-[#0d1117]">
                      Networking &amp; Support Engineering
                    </h3>
                    <p className="font-mono text-xs text-[#57606a] mt-1">
                      Issued by SkillJobs • Systems support, networking infrastructure &amp; diagnostics
                    </p>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#edf5ff] text-[#0d1117] border border-[rgba(13,17,23,0.08)] self-start md:self-auto">
                    Completed
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === "projects" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,17,23,0.06)]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
                  All Verified Systems &amp; Models
                </span>
                <span className="font-mono text-xs text-[#0d1117]">
                  4 Builds
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#edf5ff]/60 border border-[rgba(13,17,23,0.06)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#57606a]">01</span>
                    <span className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-full bg-white border border-[rgba(13,17,23,0.08)]">
                      ML / EDA
                    </span>
                  </div>
                  <h3 className="font-sans text-base font-medium text-[#0d1117]">
                    AI-Based Hybrid Model for Eye Disease Classification
                  </h3>
                  <p className="text-xs text-[#57606a] leading-relaxed">
                    Data preprocessing, feature scaling, and exploratory data analysis on the Pima Diabetes dataset. Logistic Regression &amp; Random Forest comparisons.
                  </p>
                  <div className="font-mono text-[0.6875rem] text-[#0d1117] pt-2">
                    Python • Scikit-learn • Pandas • Matplotlib
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#edf5ff]/60 border border-[rgba(13,17,23,0.06)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#57606a]">02</span>
                    <span className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-full bg-white border border-[rgba(13,17,23,0.08)]">
                      ML / Web App
                    </span>
                  </div>
                  <h3 className="font-sans text-base font-medium text-[#0d1117]">
                    Machine Learning-Based Student Performance Prediction System
                  </h3>
                  <p className="text-xs text-[#57606a] leading-relaxed">
                    Comparative evaluation of Logistic Regression, SVM, ANN, and DNN with real-time prediction and web-based dashboard.
                  </p>
                  <div className="font-mono text-[0.6875rem] text-[#0d1117] pt-2">
                    Logistic Regression • SVM • ANN • DNN
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#edf5ff]/60 border border-[rgba(13,17,23,0.06)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#57606a]">03</span>
                    <span className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-full bg-white border border-[rgba(13,17,23,0.08)]">
                      Deep Learning
                    </span>
                  </div>
                  <h3 className="font-sans text-base font-medium text-[#0d1117]">
                    Deep Learning-Based Automatic Identification of Eye Disease
                  </h3>
                  <p className="text-xs text-[#57606a] leading-relaxed">
                    Medical image classification using CNN and MobileNetV2 for COVID-19, Pneumonia, Tuberculosis, and Normal chest/ocular samples.
                  </p>
                  <div className="font-mono text-[0.6875rem] text-[#0d1117] pt-2">
                    CNN • MobileNetV2 • Augmentation
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#edf5ff]/60 border border-[rgba(13,17,23,0.06)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#57606a]">04</span>
                    <span className="font-mono text-[0.6875rem] px-2 py-0.5 rounded-full bg-white border border-[rgba(13,17,23,0.08)]">
                      Full-Stack Web
                    </span>
                  </div>
                  <h3 className="font-sans text-base font-medium text-[#0d1117]">
                    Player Draft System
                  </h3>
                  <p className="text-xs text-[#57606a] leading-relaxed">
                    Roster management and dynamic team draft web application with responsive UI, team allocation algorithms, and authentication.
                  </p>
                  <div className="font-mono text-[0.6875rem] text-[#0d1117] pt-2">
                    React.js • Node.js • Tailwind CSS • JS
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CONTENT / WRITING PLACEHOLDER */}
          {activeTab === "content" && (
            <div className="space-y-6 animate-fadeIn text-left">
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,17,23,0.06)]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
                  Technical Content &amp; Publications
                </span>
                <span className="font-mono text-xs text-[#57606a]">
                  In Preparation
                </span>
              </div>

              <div className="py-12 px-6 rounded-2xl bg-[#edf5ff]/40 border border-dashed border-[rgba(13,17,23,0.12)] text-center space-y-4">
                <div className="w-10 h-10 rounded-full bg-white border border-[rgba(13,17,23,0.1)] flex items-center justify-center mx-auto text-[#0d1117] font-mono text-sm">
                  ✍
                </div>
                <h3 className="font-sans text-xl font-medium text-[#0d1117]">
                  Technical Notes &amp; Case Studies in Progress
                </h3>
                <p className="text-sm text-[#57606a] max-w-md mx-auto leading-relaxed">
                  Future writeups on machine learning experimentation, software architecture, and operational leadership workflows will be published here.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: EXTRA ACTIVITIES */}
          {activeTab === "activities" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,17,23,0.06)]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
                  Extracurricular &amp; Community Chronicle
                </span>
                <span className="font-mono text-xs text-[#0d1117]">
                  DIU Pabna &amp; Beyond
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 p-5 rounded-2xl bg-[#edf5ff]/50 border border-[rgba(13,17,23,0.06)]">
                  <span className="font-mono text-[0.6875rem] text-[#57606a] uppercase tracking-wider block">
                    Governance &amp; Operations
                  </span>
                  <h3 className="font-sans text-base font-medium text-[#0d1117]">
                    DIU Pabna Student Association
                  </h3>
                  <p className="text-xs text-[#57606a] leading-relaxed">
                    Held Vice President (2025–Present) and Treasurer (2024–2025) positions. Led 100+ volunteers, grew active membership by 35%, and expanded annual events by 40%.
                  </p>
                </div>

                <div className="space-y-2 p-5 rounded-2xl bg-[#edf5ff]/50 border border-[rgba(13,17,23,0.06)]">
                  <span className="font-mono text-[0.6875rem] text-[#57606a] uppercase tracking-wider block">
                    Large-Scale Sports Festival
                  </span>
                  <h3 className="font-sans text-base font-medium text-[#0d1117]">
                    Tarunner Mohotsob
                  </h3>
                  <p className="text-xs text-[#57606a] leading-relaxed">
                    Spearheaded multi-discipline athletic and cultural event featuring cricket, football, mini marathon, archery, and band concert.
                  </p>
                </div>

                <div className="space-y-2 p-5 rounded-2xl bg-[#edf5ff]/50 border border-[rgba(13,17,23,0.06)]">
                  <span className="font-mono text-[0.6875rem] text-[#57606a] uppercase tracking-wider block">
                    Humanitarian Logistics
                  </span>
                  <h3 className="font-sans text-base font-medium text-[#0d1117]">
                    Flood Relief: Feni &amp; Sylhet
                  </h3>
                  <p className="text-xs text-[#57606a] leading-relaxed">
                    Organized volunteer dispatch, essential ration logistics, and on-the-ground support during severe regional flooding.
                  </p>
                </div>

                <div className="space-y-2 p-5 rounded-2xl bg-[#edf5ff]/50 border border-[rgba(13,17,23,0.06)]">
                  <span className="font-mono text-[0.6875rem] text-[#57606a] uppercase tracking-wider block">
                    Competitive Programming &amp; Ecology
                  </span>
                  <h3 className="font-sans text-base font-medium text-[#0d1117]">
                    Contests &amp; Campus Tree Distribution
                  </h3>
                  <p className="text-xs text-[#57606a] leading-relaxed">
                    Competed in Take-Off Fall 2022 and Unlock the Algorithm Spring 2024; organized campus-wide tree sapling distribution drives.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
