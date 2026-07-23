import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaPython,
  FaReact,
  FaDatabase,
} from "react-icons/fa";
import { SiFastapi } from "react-icons/si";

const projects = [
  {
    featured: true,
    title: "AimRoute – AI Career Guidance Platform",
    description:
      "Developed a full-stack AI-powered career guidance platform that analyzes users' skills, interests, and assessment responses to recommend personalized career paths across multiple domains. Designed secure RESTful APIs with FastAPI, built a responsive React frontend, integrated MySQL for structured data management, and automated code quality checks using GitHub Actions CI.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "MySQL",
      "GitHub Actions",
    ],
    features: [
      "AI-Powered Career Recommendations",
      "JWT Authentication",
      "RESTful APIs",
      "Responsive React UI",
      "MySQL Database",
    ],
    github: "https://github.com/KamleshN2003",
    demo: "#",
  },
  {
    featured: false,
    title: "Grocery Management System",
    description:
      "Designed and developed a full-stack web application for managing grocery store operations, including inventory, suppliers, orders, and customer transactions. Built using Flask and MySQL with MVC architecture and a responsive Bootstrap interface.",
    tech: ["Python", "Flask", "MySQL", "Bootstrap"],
    github: "https://github.com/KamleshN2003",
  },
  {
    featured: false,
    title: "Number Guesser Game",
    description:
      "Developed a console-based Python game implementing object-oriented programming principles, randomized gameplay, and robust input validation while reinforcing Data Structures & Algorithms concepts.",
    tech: ["Python", "OOP", "DSA"],
    github: "https://github.com/KamleshN2003",
  },
];

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="bg-[#0b1120] py-24 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-semibold uppercase tracking-[5px] text-cyan-400">
            Featured Projects
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Things I've Built
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-7 text-gray-400">
            A selection of projects showcasing my experience in full-stack
            development, software engineering, and data-driven application
            development.
          </p>
        </motion.div>

        {/* Featured Project */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 grid items-center gap-10 overflow-hidden rounded-3xl border border-cyan-500/20 bg-[#111827] transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.18)] lg:grid-cols-2"
        >

          {/* Architecture Panel */}

          <div className="flex h-[380px] items-center justify-center bg-gradient-to-br from-slate-950 via-[#111827] to-slate-900 p-8">

            <div className="w-full max-w-md rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-6 backdrop-blur-md">

              <h3 className="mb-6 text-center text-2xl font-bold text-cyan-400">
                AimRoute Architecture
              </h3>

              <div className="space-y-4">

                <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <FaReact className="text-xl text-cyan-400" />
                    <span className="text-gray-300">Frontend</span>
                  </div>

                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
                    React.js
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <SiFastapi className="text-xl text-cyan-400" />
                    <span className="text-gray-300">Backend</span>
                  </div>

                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
                    FastAPI
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <FaDatabase className="text-xl text-cyan-400" />
                    <span className="text-gray-300">Database</span>
                  </div>

                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
                    MySQL
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <FaPython className="text-xl text-cyan-400" />
                    <span className="text-gray-300">AI Engine</span>
                  </div>

                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
                    Python
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3">
                  <span className="text-gray-300">
                    CI / Automation
                  </span>

                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
                    GitHub Actions
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* Right Content */}

          <div className="p-10">
                        <span className="rounded-full bg-cyan-500/20 px-4 py-1 text-sm text-cyan-300">
              ⭐ Featured Project
            </span>

            <h3 className="mt-5 text-3xl font-bold">
              {featured.title}
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              {featured.description}
            </p>

            {/* Tech Stack */}

            <div className="mt-7 flex flex-wrap gap-3">

              {featured.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-500/20 bg-slate-800 px-4 py-2 text-sm transition-all duration-300 hover:scale-105 hover:bg-cyan-500/20"
                >
                  {item}
                </span>
              ))}

            </div>

            {/* Features */}

            <div className="mt-8">

              <h4 className="mb-3 font-semibold text-cyan-400">
                Key Features
              </h4>

              <ul className="grid gap-3 text-gray-300 md:grid-cols-2">

                {featured.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="text-cyan-400">✓</span>
                    {feature}
                  </li>
                ))}

              </ul>

            </div>

            {/* Buttons */}

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href={featured.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-cyan-400"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href={featured.demo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl border border-cyan-400 px-6 py-3 text-cyan-300 transition-all duration-300 hover:scale-105 hover:bg-cyan-500/20"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

            </div>

          </div>

        </motion.div>

        {/* Other Projects */}

        <div className="grid gap-8 md:grid-cols-2">

          {others.map((project, index) => (

            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-cyan-500/20 bg-[#111827] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.20)]"
            >

              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">

                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-800 px-3 py-1 text-sm"
                  >
                    {tech}
                  </span>
                ))}

              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-cyan-400 transition-all duration-300 hover:text-cyan-300"
              >
                <FaGithub />
                View on GitHub
              </a>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}