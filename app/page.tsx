import Image from "next/image";
import { projects } from "./projects/data";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Linkedin,
  GraduationCap,
  Code2,
  BrainCircuit,
  Database,
  BarChart3,
  Award,
  BookOpen,
  MapPin,
  ExternalLink,
} from "lucide-react";

const experiences = [
  {
    role: "Data Annotator",
    company:
      "MindFlow Technology · Assigned via PT Dalligent Solusi Indonesia",
    date: "Mar 2026 — Sep 2026",
    overview:
      "Supported autonomous-driving AI development by annotating and validating visual and LiDAR data. Worked across 2D traffic-sign labeling, 3D point-cloud tasks, and quality review to help maintain consistent dataset annotations.",
    responsibilities: [
      {
        title: "2D Traffic Sign Annotation",
        description:
          "Identified and labeled traffic signs in image data using bounding boxes, following project-specific class definitions and annotation guidelines.",
      },
      {
        title: "LiDAR Point-Cloud Annotation",
        description:
          "Worked with 3D point-cloud data to identify and segment objects, including objects affected by occlusion and challenging scene conditions.",
      },
      {
        title: "3D Object Detection",
        description:
          "Annotated 3D objects for parking-related autonomous-driving scenarios, applying the required object classes and spatial labeling workflow.",
      },
      {
        title: "Quality Assurance & Rework",
        description:
          "Selected as a QA Reviewer to inspect annotation outputs, identify labeling issues, and perform validation and rework in accordance with project standards.",
      },
    ],
    highlight:
      "Maintained 85%–100% annotation accuracy across annotation, validation, and QA cycles.",
    tools: ["2D Bounding Boxes", "LiDAR Point Clouds", "3D Object Detection", "Annotation QA"],
  },
  {
    role: "IT Helpdesk & Operator (Core Banking Operations Engineer)",
    company: "Fortress Digital Services (PT Sarana Pactindo)",
    date: "Aug 2025 — Feb 2026",
    overview:
      "Supported daily core banking operations by executing scheduled Close of Business (COB) and End of Day (EOD) activities across more than 20 client banking environments. The role focused on operational monitoring, backup procedures, validation, and first-level troubleshooting.",
    responsibilities: [
      {
        title: "COB/EOD Operations",
        description:
          "Executed scheduled Close of Business and End of Day procedures across client banking environments, working with Temenos T24 and IBM AS400 systems.",
      },
      {
        title: "Backup, Restore & Validation",
        description:
          "Performed TAFJ and TAFC backup and restore procedures, followed by validation checks in accordance with operational runbooks.",
      },
      {
        title: "Batch & System Monitoring",
        description:
          "Monitored batch-processing progress and system activities during operational windows, checking execution status and escalating issues when required.",
      },
      {
        title: "First-Level Troubleshooting",
        description:
          "Investigated operational errors and performed initial troubleshooting to support the continuity of critical banking processes.",
      },
    ],
    highlight:
      "Supported COB/EOD operations across 20+ client banking environments.",
    tools: ["Temenos T24", "IBM AS400", "TAFJ", "TAFC", "Linux / RHEL"],
  },
  {
    role: "Data Analyst Intern",
    company: "PT Maribelajar Indonesia Cerdas · MSIB Program",
    date: "Aug 2022 — Dec 2022",
    overview:
      "Worked on data analytics and machine-learning activities, preparing datasets for analysis, building business intelligence dashboards, and contributing to a recommendation-system project.",
    responsibilities: [
      {
        title: "Exploratory Data Analysis & Preparation",
        description:
          "Conducted exploratory data analysis to understand dataset characteristics, then performed data cleaning, preprocessing, and feature engineering to prepare data for downstream analysis.",
      },
      {
        title: "Business Intelligence Dashboard",
        description:
          "Developed interactive Power BI dashboards to present sales, revenue, profit, and key performance indicators in a format that supports business monitoring.",
      },
      {
        title: "Recommendation System",
        description:
          "Contributed to the development and evaluation of a recommendation system using Azure Machine Learning and Azure SQL Database.",
      },
    ],
    highlight:
      "Delivered analytical dashboards and contributed to a cloud-based recommendation-system workflow.",
    tools: ["Python", "Power BI", "Azure Machine Learning", "Azure SQL Database", "SQL"],
  },
  {
    role: "Information Systems Laboratory Assistant & Head Assistant",
    company: "Gunadarma University",
    date: "Sep 2021 — Sep 2023",
    overview:
      "Supported university laboratory learning activities by guiding students through programming and database practical sessions. Later took on the Head Assistant role, coordinating assistant activities and supporting laboratory operations.",
    responsibilities: [
      {
        title: "Programming & Database Instruction",
        description:
          "Delivered practical laboratory sessions covering C, C++, and MySQL, helping students understand programming concepts and database fundamentals through hands-on exercises.",
      },
      {
        title: "Learning Materials & Assessment",
        description:
          "Prepared practical exercises and assessment materials, and supported students while they completed laboratory assignments.",
      },
      {
        title: "Team Coordination",
        description:
          "Promoted to Head Assistant and coordinated three laboratory assistants while supporting laboratory administration, operations, and reporting.",
      },
    ],
    highlight:
      "Promoted to Head Assistant with coordination responsibilities for a team of three assistants.",
    tools: ["C", "C++", "MySQL", "Teaching Assistance", "Team Coordination"],
  },
];

const skillGroups = [
  {
    icon: Code2,
    title: "Programming & Data",
    items: [
      "Python",
      "SQL",
      "MySQL",
      "PostgreSQL",
      "Microsoft Excel",
      "EDA",
      "Data Cleaning",
      "Data Visualization",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & AI",
    items: [
      "Scikit-learn",
      "TensorFlow / Keras",
      "Random Forest",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "Decision Tree",
      "Regression",
      "Classification",
      "Clustering",
      "SMOTE",
    ],
  },
  {
    icon: Database,
    title: "Deployment & Platforms",
    items: [
      "Streamlit",
      "Joblib",
      "ML Pipeline",
      "Microsoft Azure",
      "Azure Machine Learning",
      "Azure SQL",
      "Linux (RHEL)",
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics & Productivity",
    items: [
      "Power BI",
      "Microsoft Office",
      "Lark Suite",
      "Google Workspace",
      "Data Reporting",
    ],
  },
];

const certifications = [
  {
    name: "Associate Data Scientist (BNSP)",
    url: "https://drive.google.com/file/d/1OVdgjkPUJHE2dE2zg_lYaHdJosrnBxID/view",
  },
  {
    name: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
    url: "https://learn.microsoft.com/en-us/users/zekrifitraramadhan-7436/credentials/a7ff57723b04692b",
  },
  {
    name: "Microsoft Certified: Azure Data Fundamentals (DP-900)",
    url: "https://www.credly.com/badges/07beae1e-872a-4b53-8490-0787f47d18c4/linked_in_profile",
  },
  {
    name: "Data Science Bootcamp — Digital Skola",
    url: "https://drive.google.com/file/d/1JFM2hGLVteKBrHIM8hXTN6PnxhjFSV_B/view",
  },
  {
    name: "Bangkit Academy — Cloud Computing Learning Path",
    url: "",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <div className="fixed inset-0 -z-10 grid-bg pointer-events-none" />

      {/* NAVBAR */}
      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#080b12]/85 backdrop-blur-xl">
        <nav className="container flex h-[72px] items-center justify-between">
          <a
            href="#home"
            className="text-sm font-black tracking-[.18em] text-white"
          >
            ZEKRI<span className="text-sky-400">/PORTOFOLIO</span>
          </a>

          <div className="hidden gap-7 text-sm text-slate-400 lg:flex">
            <a className="hover:text-white" href="#about">
              About
            </a>
            <a className="hover:text-white" href="#experience">
              Experience
            </a>
            <a className="hover:text-white" href="#projects">
              Projects
            </a>
            <a className="hover:text-white" href="#skills">
              Skills
            </a>
            <a className="hover:text-white" href="#education">
              Education
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full border border-sky-300/30 px-4 py-2 text-xs font-semibold text-sky-200 transition hover:bg-sky-300/10"
          >
            Contact <ArrowUpRight className="ml-1 inline" size={14} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="container grid min-h-[650px] items-center gap-12 py-24 lg:grid-cols-[1.2fr_.8fr]"
      >
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            Data · AI · Analytics
          </div>

          <p className="section-label mb-5">
            INFORMATION SYSTEMS · DATA ENTHUSIAST
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight text-white md:text-7xl">
            Turning data into{" "}
            <span className="gradient-text">meaningful solutions.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            I’m{" "}
            <strong className="font-semibold text-slate-200">
              Zekri Fitra Ramadhan
            </strong>
            , an Information Systems graduate with hands-on experience in data
            analytics, machine learning, AI data annotation, and technology
            operations.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-sky-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
            >
              Explore projects{" "}
              <ArrowUpRight className="ml-2 inline" size={16} />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-300/50"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-2">
            {[
              "Python",
              "SQL",
              "Machine Learning",
              "Power BI",
              "Computer Vision",
            ].map((x) => (
              <span key={x} className="tag rounded-full px-3 py-1.5 text-xs">
                {x}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-8 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="panel relative rounded-3xl p-6 shadow-2xl shadow-sky-950/30">
            <div className="flex items-center justify-between">
              <span className="section-label">Profile snapshot</span>
              <span className="text-xs text-slate-500">
                BEKASI · INDONESIA
              </span>
            </div>

            <div className="my-6 overflow-hidden rounded-2xl border border-white/10">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/profile-portrait.png"
                  alt="Zekri Fitra Ramadhan in graduation attire"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 85vw, 360px"
                />
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-3">
                <span className="text-slate-500">Education</span>
                <span className="text-right text-slate-200">
                  Information Systems
                </span>
              </div>

              <div className="flex justify-between border-b border-white/5 pb-3">
                <span className="text-slate-500">University</span>
                <span className="text-slate-200">Gunadarma</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">GPA</span>
                <span className="text-sky-300">3.95 / 4.00</span>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#about"
          className="hidden items-center gap-2 text-xs text-slate-500 lg:flex"
        >
          <ArrowDown size={14} /> Scroll to explore
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="container border-t border-white/5 py-24">
        <p className="section-label">About me</p>

        <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.1fr_.9fr] md:gap-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[.22em] text-sky-300">
              ZEKRI FITRA RAMADHAN
            </p>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-4xl">
              Data Enthusiast
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-8 text-slate-400 md:text-base">
              <p>
                I am an Information Systems graduate from Gunadarma University
                with a strong foundation in information technology and
                data-driven problem solving. I have experience across data
                analytics, machine learning, computer vision, AI data
                annotation, and operational technology.
              </p>

              <p>
                My practical work includes preparing and analyzing datasets,
                developing and evaluating machine-learning models, building
                interactive dashboards, and supporting AI development through
                annotation and quality review. I enjoy transforming complex
                data into useful insights and solutions.
              </p>

              <p>
                I bring an analytical, detail-oriented approach, supported by
                collaborative experience in professional, academic, and
                project environments. I am continuously developing my skills
                across data, AI, and software technologies.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "Data Analytics",
                "Machine Learning",
                "Computer Vision",
                "AI Data Annotation",
                "Dashboard Development",
              ].map((x) => (
                <span key={x} className="tag rounded-full px-3 py-1.5 text-xs">
                  {x}
                </span>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-xs text-slate-500">Education</p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  Gunadarma University
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">GPA</p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  3.95 / 4.00 · Cum Laude
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[390px]">
            <div className="absolute -inset-4 rounded-[2rem] bg-sky-400/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-2 shadow-2xl shadow-black/40">
              <div className="relative aspect-[2/3] overflow-hidden rounded-xl">
                <Image
                  src="/profile-portrait.png"
                  alt="Zekri Fitra Ramadhan graduation portrait"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 85vw, 390px"
                />
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/10 bg-[#111827] px-4 py-3 shadow-xl">
              <p className="text-xs text-slate-500">Bachelor’s Degree</p>
              <p className="mt-1 text-sm font-semibold text-white">
                Information Systems
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="border-y border-white/5 bg-white/[.015] py-24"
      >
        <div className="container">
          <p className="section-label">Professional Background</p>

          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Experience
          </h2>

          <div className="mt-10 grid gap-5">
            {experiences.map((e, index) => (
              <article
                key={e.role}
                className="panel overflow-hidden rounded-2xl p-6 md:p-8"
              >
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                  <div className="min-w-0">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-300/20 bg-sky-300/10 text-xs font-bold text-sky-300">
                        0{index + 1}
                      </span>
                      <span className="section-label">Professional Experience</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white md:text-xl">
                      {e.role}
                    </h3>
                    <p className="mt-2 text-sm text-sky-300">{e.company}</p>
                  </div>

                  <span className="whitespace-nowrap rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 text-xs text-slate-400">
                    {e.date}
                  </span>
                </div>

                <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-400">
                  {e.overview}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {e.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1 text-[11px] text-slate-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <details className="group mt-6 border-t border-white/10 pt-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-sky-300 outline-none transition hover:text-sky-200 [&::-webkit-details-marker]:hidden">
                    <span>View responsibilities & details</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sky-300/20 text-lg leading-none transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    {e.responsibilities.map((item) => (
                      <div key={item.title} className="rounded-xl border border-white/[.07] bg-black/10 p-4">
                        <h4 className="text-sm font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-7 text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl border border-sky-300/15 bg-sky-300/[.045] p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[.16em] text-sky-300">
                      Highlight
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {e.highlight}
                    </p>
                  </div>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="container py-24">
        <p className="section-label">Selected work</p>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Projects & portfolio
          </h2>

          <span className="text-sm text-slate-500">
            {projects.length} projects · From analytics to design
          </span>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">
          A collection of academic, professional, and independent projects
          presented in my portfolio. Select a project to review its visual
          preview and key details.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="panel group block overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-sky-300/30"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-white/5 bg-slate-900">
                {p.images[0] && (
                  <Image
                    src={`/projects/${p.slug}/${p.images[0]}`}
                    alt={`${p.title} project preview`}
                    fill
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.025]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-600">
                    {p.n} / {projects.length}
                  </span>

                  <ArrowUpRight
                    className="text-slate-600 transition group-hover:text-sky-300"
                    size={18}
                  />
                </div>

                <p className="mt-5 text-[10px] font-bold tracking-[.15em] text-sky-300">
                  {p.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-white">
                  {p.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/5 pt-4 text-xs leading-6 text-slate-300">
                  <span className="text-slate-500">Outcome · </span>
                  {p.shortResult ?? p.result}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="border-y border-white/5 bg-white/[.015] py-24"
      >
        <div className="container">
          <p className="section-label">Technical capabilities</p>

          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Skills & technologies
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {skillGroups.map(({ icon: Icon, title, items }) => (
              <div key={title} className="panel rounded-2xl p-6">
                <Icon className="mb-5 text-sky-300" size={24} />

                <h3 className="font-semibold text-white">{title}</h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((i) => (
                    <span
                      key={i}
                      className="rounded-md bg-white/5 px-2.5 py-1.5 text-xs text-slate-400"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION & CERTIFICATIONS */}
      <section id="education" className="container py-24">
        <p className="section-label">Education & credentials</p>

        <div className="mt-4 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="panel rounded-2xl p-7">
            <GraduationCap className="mb-5 text-sky-300" size={28} />

            <h2 className="text-2xl font-semibold text-white">
              Gunadarma University
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Bachelor’s Degree · Information Systems
            </p>

            <p className="mt-1 text-sm text-slate-500">
              2019 — 2023 · Faculty of Computer Science and Information
              Technology
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs text-slate-500">Grade Point Average</p>

              <p className="mt-1 text-2xl font-semibold text-sky-300">
                3.95 / 4.00{" "}
                <span className="text-sm font-normal text-slate-400">
                  · Cum Laude
                </span>
              </p>
            </div>
          </div>

          <div className="panel rounded-2xl p-7">
            <Award className="mb-5 text-sky-300" size={28} />

            <h3 className="text-xl font-semibold text-white">
              Certifications & training
            </h3>

            <ul className="mt-5 grid gap-3">
              {certifications.map((c) => (
                <li key={c.name}>
                  {c.url ? (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 text-sm leading-6 text-slate-300 transition hover:text-sky-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{c.name}</span>
                      <ExternalLink
                        size={14}
                        className="mt-1 shrink-0 text-slate-600 transition group-hover:text-sky-300"
                      />
                    </a>
                  ) : (
                    <div className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{c.name}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="panel mt-5 rounded-2xl p-7">
          <div className="flex items-center gap-3">
            <BookOpen className="text-sky-300" size={23} />
            <h3 className="text-lg font-semibold text-white">
              Published undergraduate research
            </h3>
          </div>

          <p className="mt-3 text-sm font-medium text-slate-200">
            Sentiment Analysis of Honkai: Star Rail Indonesian Language Reviews
            on Google Play Store Using BERT Method
          </p>

          <p className="mt-2 text-sm text-slate-400">
            International Journal of Engineering, Science and Information
            Technology (IJESTY), Vol. 3 No. 3, 2023.
          </p>

          <a
            className="mt-3 inline-flex items-center gap-2 text-sm text-sky-300 hover:text-sky-200"
            href="https://doi.org/10.52088/ijesty.v3i3.462"
            target="_blank"
            rel="noreferrer"
          >
            Read publication <ExternalLink size={14} />
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container py-24">
        <div className="panel rounded-3xl p-8 text-center md:p-14">
          <p className="section-label">Contact</p>

          <h2 className="mt-4 text-3xl font-semibold text-white md:text-5xl">
            Let’s connect.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
            Interested in data analytics, AI, machine learning, or technology
            opportunities? Feel free to reach out.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:zekrifitra@gmail.com"
              className="inline-flex items-center rounded-full bg-sky-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-sky-300"
            >
              <Mail className="mr-2" size={16} />
              zekrifitra@gmail.com
            </a>

            <a
              href="https://www.linkedin.com/in/zekri-fitra-ramadhan/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-sky-300/50"
            >
              <Linkedin className="mr-2" size={16} />
              LinkedIn
            </a>
          </div>

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-500">
            <MapPin size={14} />
            Bekasi, Indonesia
          </div>
        </div>

        <footer className="pt-8 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Zekri Fitra Ramadhan. Built with Next.js.
        </footer>
      </section>
    </main>
  );
}
