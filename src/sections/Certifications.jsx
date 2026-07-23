import { motion } from "framer-motion";
import {
  FaCertificate,
  FaGoogle,
  FaPython,
  FaShieldAlt,
} from "react-icons/fa";
import { FaBriefcase } from "react-icons/fa";
const certifications = [
  {
    title: "Python Full Stack Development",
    issuer: "AICTE",
    year: "2025",
    icon: <FaPython />,
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Python with Data Structures & Algorithms",
    issuer: "Physics Wallah",
    year: "2025",
    icon: <FaPython />,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Data-Driven Cybersecurity using Python",
    issuer: "School of Computer Application, KIIT",
    year: "2025",
    icon: <FaShieldAlt />,
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    year: "2025",
    icon: <FaBriefcase />,
    color: "from-sky-500 to-cyan-600",
  },
  {
    title: "Google Analytics Certification (GA4)",
    issuer: "Google",
    year: "2025",
    icon: <FaGoogle />,
    color: "from-orange-500 to-red-500",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-[#0b1120] py-24 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 font-semibold">
            Certifications
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Professional Credentials
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto leading-7">
            Certifications that reflect my continuous learning journey in
            software development, data analytics, cybersecurity, and modern
            technologies.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-[#111827] p-8"
            >

              {/* Top Gradient */}

              <div
                className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${cert.color}`}
              />

              {/* Icon */}

              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cert.color}
                flex items-center justify-center text-3xl mb-6`}
              >
                {cert.icon}
              </div>

              {/* Title */}

              <h3 className="text-2xl font-bold leading-8">
                {cert.title}
              </h3>

              {/* Issuer */}

              <p className="text-cyan-400 mt-4">
                {cert.issuer}
              </p>

              {/* Year */}

              <p className="text-gray-400 mt-2">
                Issued • {cert.year}
              </p>

              {/* Divider */}

              <div className="border-t border-slate-700 my-6"></div>

              {/* Footer */}

              <div className="flex items-center justify-between">

                <span className="flex items-center gap-2 text-sm text-gray-300">

                  <FaCertificate />

                  Verified Credential

                </span>

                <span className="text-cyan-400 font-semibold">
                  #{index + 1}
                </span>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}