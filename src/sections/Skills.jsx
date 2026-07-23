import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaDatabase,
  FaServer,
  FaLaptopCode,
  FaTools,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Data Science & Analytics",
    icon: <FaDatabase />,
    skills: [
      "Python",
      "SQL",
      "Plotly",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Machine Learning (Basics)",
      "Data Structures & Algorithms",
    ],
  },
  {
    title: "Backend Development",
    icon: <FaServer />,
    skills: [
      "FastAPI",
      "Flask",
      "REST API Design",
      "MySQL",
      "Object-Oriented Programming",
    ],
  },
  {
    title: "Frontend Development",
    icon: <FaLaptopCode />,
    skills: [
      "React.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: <FaTools />,
    skills: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "VS Code",
      "Jupyter Notebook",
      "Anaconda",
      "IntelliJ IDEA",
      "Google Colab",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#0b1120] py-24 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 font-semibold">
            My Skills
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Technologies & Tools
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-7 text-gray-400">
            A collection of technologies, frameworks, and tools that I use
            to build scalable applications, analyze data, and solve
            real-world problems.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2">

          {skillCategories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="min-h-[420px] rounded-3xl border border-cyan-500/20 bg-[#111827] p-8 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]"
            >

              {/* Heading */}

              <div className="mb-8 flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-3xl text-cyan-400">
                  {category.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {category.title}
                </h3>

              </div>

              {/* Skills */}

              <div className="grid gap-4 sm:grid-cols-2">

                {category.skills.map((skill) => (

                  <div
                    key={skill}
                    className="flex items-center gap-3 rounded-xl bg-slate-800/60 px-4 py-3 transition-all duration-300 hover:bg-cyan-500/10"
                  >

                    <FaCheckCircle className="text-cyan-400" />

                    <span className="text-sm text-gray-300">
                      {skill}
                    </span>

                  </div>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}