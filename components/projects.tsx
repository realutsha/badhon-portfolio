import React from "react";

interface ProjectItem {
  id: string;
  num: string;
  title: string;
  tech: string[];
  description: string;
  highlights: string[];
  category: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "project-01",
    num: "01",
    title: "AI-Based Hybrid Model for Eye Disease Classification using Deep Learning",
    category: "Machine Learning & Data Analysis",
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    description:
      "Performed data preprocessing, feature scaling, and exploratory data analysis on the Pima Diabetes dataset. Trained and compared Logistic Regression and Random Forest models for diabetes prediction.",
    highlights: [
      "Data preprocessing & feature scaling pipeline",
      "Exploratory data analysis & statistical distribution checks",
      "Logistic Regression & Random Forest comparative model training",
      "Evaluation against diabetes classification benchmarks",
    ],
  },
  {
    id: "project-02",
    num: "02",
    title: "Machine Learning-Based Student Performance Prediction System",
    category: "Predictive Modeling & Web Systems",
    tech: ["Logistic Regression", "SVM", "ANN", "DNN", "Web App"],
    description:
      "Developed and evaluated machine learning models including Logistic Regression, SVM, ANN, and DNN. Performed comprehensive data preprocessing, feature engineering, real-time prediction, and analysis alongside an interactive web interface.",
    highlights: [
      "Comparative modeling: Logistic Regression, SVM, ANN, and DNN",
      "End-to-end feature engineering & data preprocessing",
      "Real-time student performance prediction engine",
      "Web application integration for operational prediction & analysis",
    ],
  },
  {
    id: "project-03",
    num: "03",
    title: "Deep Learning-Based Automatic Identification of Eye Disease",
    category: "Medical Computer Vision & Deep Learning",
    tech: ["CNN", "MobileNetV2", "Image Augmentation", "Model Evaluation"],
    description:
      "Developed a deep learning-based medical image classification system using CNN and MobileNetV2 architectures. Performed image preprocessing, data augmentation, and model evaluation to classify four distinct diagnostic states.",
    highlights: [
      "Custom CNN & MobileNetV2 architecture implementation",
      "Robust image preprocessing & data augmentation pipelines",
      "Multi-class classification: COVID-19, Pneumonia, Tuberculosis, Normal",
      "Comprehensive diagnostic model evaluation",
    ],
  },
  {
    id: "project-04",
    num: "04",
    title: "Player Draft System",
    category: "Full-Stack Web Development",
    tech: ["React.js", "Node.js", "Tailwind CSS", "JavaScript"],
    description:
      "Designed and developed a player draft and team management web application tailored to streamline roster operations, player selection cycles, and team composition workflows.",
    highlights: [
      "Roster and player management system",
      "Real-time team allocation & draft dynamics",
      "User authentication & session control",
      "Responsive UI with dynamic state handling",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      aria-label="02 Projects and Selected Work"
      className="relative w-full py-24 md:py-32 px-[max(5.6vw,1.25rem)] md:px-[max(5.6vw,2rem)] border-b border-[rgba(13,17,23,0.08)] bg-[#edf5ff]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-[rgba(13,17,23,0.1)] gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#57606a]">
              02 — PROJECTS
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-normal tracking-tight text-[#0d1117] mt-2">
              Selected work
            </h2>
          </div>
          <p className="font-mono text-xs text-[#57606a] uppercase tracking-wider max-w-xs">
            Academic &amp; applied engineering initiatives spanning AI, machine learning, and full-stack systems.
          </p>
        </div>

        {/* Project List */}
        <div className="divide-y divide-[rgba(13,17,23,0.1)]">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="py-14 md:py-18 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start group"
            >
              {/* Left Column: Number & Category */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl md:text-3xl font-light text-[#57606a]">
                    {project.num}
                  </span>
                  <span className="font-mono text-[0.6875rem] uppercase tracking-widest px-2.5 py-1 rounded-full bg-white border border-[rgba(13,17,23,0.08)] text-[#0d1117]">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-sans text-xl md:text-2xl font-medium text-[#0d1117] leading-snug group-hover:text-[#1e3a8a] transition-colors">
                  {project.title}
                </h3>
              </div>

              {/* Right Column: Description, Highlights, and Tech Stack */}
              <div className="lg:col-span-8 space-y-6">
                <p className="text-base md:text-lg text-[#24292f] leading-relaxed">
                  {project.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {project.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[#57606a]"
                    >
                      <span className="font-mono text-xs text-[#0d1117] mt-0.5">
                        →
                      </span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#57606a] mr-2 uppercase tracking-wider">
                    Stack:
                  </span>
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-3 py-1 rounded-full bg-white/80 border border-[rgba(13,17,23,0.08)] text-[#0d1117]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
