"use client";
import { useState } from "react";

export default function AdityaPortfolioWebsite() {
  const resumeUrl = "/Aditya_Yadav_CV.pdf";
  const [showCV, setShowCV] = useState(false);

  const skills = {
    Languages: ["Python", "Java", "C++", "Kotlin", "SQL", "JavaScript", "HTML", "CSS"],
    "Data & Analytics": [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "scikit-learn",
      "EDA",
      "Machine Learning",
      "Power BI",
    ],
    Tools: ["Git", "GitHub", "Android Studio", "VS Code", "Jupyter Notebook", "Google Colab"],
    "Core Concepts": ["DSA", "OOP", "Recursion", "Trees", "Graphs", "Stacks", "Queues", "Searching & Sorting"],
  };

  const projects = [
    {
      title: "Student Performance Predictor",
      desc:
        "A machine learning project developed to predict student performance using academic and behavioral data. This project involved data preprocessing, handling categorical values, feature selection, training models, and evaluating performance. It helped me strengthen my understanding of real-world machine learning workflow and how analytical thinking can be used to solve educational problems.",
      tech: ["Python", "Pandas", "NumPy", "Matplotlib", "scikit-learn"],
      link: "https://github.com/AdityaYadav41/PythonProject",
    },
    {
      title: "Superstore Sales Dashboard",
      desc:
        "An interactive Power BI dashboard created to analyze sales, profit, categories, and business trends through visual insights. This project focused on transforming raw data into meaningful reports using Power Query, DAX measures, KPI cards, and interactive charts. It improved my ability to present business data clearly and derive useful conclusions from dashboards.",
      tech: ["Power BI", "DAX", "Power Query"],
      link: "https://github.com/AdityaYadav41",
    },
    {
      title: "Android App Projects",
      desc:
        "A collection of Android mini-projects built using Kotlin, XML, and Jetpack Compose with focus on user interface design, navigation, state handling, and debugging. These projects gave me practical exposure to mobile app development and helped me understand how modern Android applications are structured and implemented from both the UI and logic side.",
      tech: ["Kotlin", "Android Studio", "Jetpack Compose", "XML"],
      link: "https://github.com/AdityaYadav41/RegistrationForm",
    },
    {
      title: "DSA Practice & Problem Solving",
      desc:
        "A strong practice area where I solved multiple coding problems related to linked lists, stacks, queues, trees, graphs, binary search, recursion, and sliding window techniques. This continuous practice improved my problem-solving skills, debugging approach, and coding confidence, while also preparing me for technical interviews and coding assessments.",
      tech: ["Java", "C++", "LeetCode"],
      link: "https://leetcode.com/u/Aditya4169/",
    },
  ];

  const certificates = [
    {
      title: "Responsive Web Design",
      issuer: "Coursera / IBM",
      file: "/certificates/ibm-html-css-js.pdf",
    },
    {
      title: "Introduction to Hardware and Operating Systems",
      issuer: "Coursera / IBM",
      file: "/certificates/python-certificate.pdf",
    },
    {
      title: "The Bits and Bytes of Computer Networking",
      issuer: "Coursera / Google",
      file: "/certificates/powerbi-certificate.pdf",
    },
    {
      title: "Fundamentals of Management",
      issuer: "Coursera / UCI",
      file: "/certificates/sql-certificate.pdf",
    },
    {
      title: "Master Generative AI & Generative AI Tools (ChatGPT & more)",
      issuer: "Infosys / Udemy",
      file: "/certificates/java-certificate.pdf",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* CV Preview Modal */}
      {showCV && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="relative h-[90vh] w-full max-w-5xl rounded-2xl bg-white shadow-2xl">
            <button
              onClick={() => setShowCV(false)}
              className="absolute right-4 top-4 z-10 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Close
            </button>

            <iframe
              src={resumeUrl}
              title="CV Preview"
              className="h-full w-full rounded-2xl"
            />
          </div>
        </div>
      )}

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.18),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm tracking-wide text-cyan-300">
                Computer Science Student • Developer • Data Enthusiast
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Aditya Yadav
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                I am a Computer Science student at Lovely Professional University with strong interest in
                software development, data analytics, Android development, and problem solving. I enjoy
                building practical projects that combine clean UI, logical thinking, and real-world use.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:scale-[1.02]"
                >
                  View Projects
                </a>

                <button
                  onClick={() => setShowCV(true)}
                  className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:scale-[1.02]"
                >
                  View CV
                </button>

                <a
                  href="#contact"
                  className="rounded-2xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-slate-900/80 p-6">
                <p className="text-sm text-cyan-300">Quick Profile</p>
                <div className="mt-4 space-y-4 text-sm text-slate-300">
                  <div>
                    <span className="font-semibold text-white">University:</span> Lovely Professional University
                  </div>
                  <div>
                    <span className="font-semibold text-white">Focus:</span> Data Science, Android, DSA, Analytics
                  </div>
                  <div>
                    <span className="font-semibold text-white">Learning:</span> Web Development, MERN Concepts, Firebase
                  </div>
                  <div>
                    <span className="font-semibold text-white">Goal:</span> Internships, placements, and strong project portfolio
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl md:p-10">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">About Me</p>
          <h2 className="mt-3 text-3xl font-bold">Get to Know Me</h2>

          <div className="mt-6 space-y-6 text-sm leading-8 text-slate-300 md:text-base">
            <p>
              I am Aditya Yadav, a Computer Science student at Lovely Professional University who is
              passionate about building a strong career in technology. I am especially interested in
              software development, data analytics, Android application development, and problem solving.
              I enjoy learning by creating practical projects that help me improve both my technical skills
              and my confidence in implementing real ideas.
            </p>

            <p>
              Over time, I have worked on projects related to machine learning, Power BI dashboards,
              Android applications, and DSA-based coding practice. These experiences have helped me
              understand how different technologies can be used to solve real-world problems. I also enjoy
              exploring new tools and continuously upgrading my knowledge through self-learning,
              coursework, and hands-on development.
            </p>

            <p>
              My goal is to secure strong internship and placement opportunities where I can apply my
              knowledge, grow as a developer, and contribute meaningfully to impactful projects. I believe
              in consistent learning, disciplined practice, and building a portfolio that genuinely reflects
              my skills, effort, and growth journey.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-6 py-12 md:px-10 lg:px-12">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Skills</p>
          <h2 className="mt-2 text-3xl font-bold">Technical Toolkit</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
              <h3 className="text-lg font-semibold text-white">{category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-slate-900 px-3 py-1 text-xs text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Projects</p>
            <h2 className="mt-2 text-3xl font-bold">Featured Work</h2>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/10"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300">
                  {project.title}
                </h3>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                  Open
                </span>
              </div>

              <p className="mt-4 text-sm leading-8 text-slate-300">{project.desc}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200 ring-1 ring-cyan-400/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 inline-flex rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-2 text-sm font-medium text-white transition group-hover:border-cyan-400/30 group-hover:text-cyan-300">
                View Project
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="certificates" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Certificates</p>
            <h2 className="mt-2 text-3xl font-bold">My Certifications</h2>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => (
            <a
              key={certificate.title}
              href={certificate.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/10"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300">
                  {certificate.title}
                </h3>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                  View
                </span>
              </div>

              <p className="mt-4 text-sm leading-8 text-slate-300">
                Issued by: {certificate.issuer}
              </p>

              <div className="mt-6 inline-flex rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-2 text-sm font-medium text-white transition group-hover:border-cyan-400/30 group-hover:text-cyan-300">
                Open Certificate
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Education</p>
            <h2 className="mt-2 text-2xl font-bold">Academic Background</h2>

            <div className="mt-5 space-y-6 text-sm leading-8 text-slate-300">
              <div>
                <p className="font-semibold text-white">Lovely Professional University</p>
                <p>B.Tech in Computer Science / related computing discipline</p>
                <p>2023 - Present</p>
              </div>

              <div>
                <p className="font-semibold text-white">Class 12th</p>
                <p>School: Suraj School</p>
                <p>Percentage / Marks: 85.8%</p>
              
              </div>

              <div>
                <p className="font-semibold text-white">Class 10th</p>
                <p>School: Suraj School</p>
                <p>Percentage / Marks: 85%</p>
                
              </div>

              <div>
                <p className="font-semibold text-white">Relevant Areas</p>
                <p>
                  Predictive Analytics, Data Structures, OOP, Android Development,
                  Database Concepts, Data Visualization
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Current Learning</p>
            <h2 className="mt-2 text-2xl font-bold">Learning Path</h2>
            <div className="mt-5 space-y-4 text-sm leading-8 text-slate-300">
              <div>
                <p className="font-semibold text-white">Web Development Fundamentals</p>
                <p>
                  Building stronger knowledge in HTML, CSS, JavaScript, and modern website structure
                  to create better portfolio projects and frontend experiences.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Future Focus</p>
                <p>
                  MERN stack, backend development, cloud basics, and advanced project deployment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 p-8 shadow-2xl md:p-10">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Contact</p>
          <h2 className="mt-2 text-3xl font-bold">Let’s Build Something Great</h2>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300">
            I am always open to learning opportunities, internships, collaborations, and technical discussions.
            Feel free to connect with me through email, GitHub, or LinkedIn.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-200">
            <a
              href="mailto:adityarao4169@gmail.com"
              className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 transition hover:bg-slate-800"
            >
              Email: adityarao4169@gmail.com
            </a>
            <a
              href="https://github.com/AdityaYadav41"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 transition hover:bg-slate-800"
            >
              GitHub: github.com/AdityaYadav41
            </a>
            <a
              href="https://linkedin.com/in/aditya-yadav12"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 transition hover:bg-slate-800"
            >
              LinkedIn: linkedin.com/in/aditya-yadav12
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}