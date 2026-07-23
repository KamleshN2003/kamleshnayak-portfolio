import { motion } from "framer-motion";
import { FaGraduationCap, FaUniversity } from "react-icons/fa";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "KIIT Deemed to be University",
    location: "Bhubaneswar, Odisha",
    duration: "Sep 2024 – May 2026",
    status: "Completed",
  },
  {
    degree: "B.Sc. Chemistry (Honours)",
    institute: "Fakir Mohan University",
    location: "Balasore, Odisha",
    duration: "Sep 2021 – May 2024",
    status: "Completed",
  },
  {
    degree: "Higher Secondary Education (12th)",
    institute: "NIST Higher Secondary School",
    location: "Odisha",
    duration: "2019 – 2021",
    status: "Completed",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#0b1120] text-white py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 font-semibold">
            Education
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Academic Journey
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto leading-7">
            My educational background has provided a strong foundation in
            computer applications, analytical thinking, and problem-solving,
            supporting my growth as a software developer.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}

          <div className="absolute left-6 top-0 h-full w-1 bg-cyan-500/30"></div>

          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative flex gap-8 mb-16"
            >

              {/* Timeline Dot */}

              <div className="relative z-10">

                <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">

                  <FaGraduationCap className="text-xl text-black" />

                </div>

              </div>

              {/* Card */}

              <div className="flex-1 bg-[#111827] border border-cyan-500/20 rounded-3xl p-8 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] transition-all duration-300">

                <span className="inline-block bg-cyan-500/20 text-cyan-300 text-sm px-3 py-1 rounded-full mb-4">
                  {item.duration}
                </span>

                <h3 className="text-2xl font-bold">
                  {item.degree}
                </h3>

                <div className="flex items-center gap-2 mt-4 text-cyan-400">

                  <FaUniversity />

                  <span>{item.institute}</span>

                </div>

                <p className="text-gray-400 mt-2">
                  {item.location}
                </p>

                <div className="mt-6 flex justify-between items-center">

                  <span className="text-sm text-gray-300">
                    Status
                  </span>

                  <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm">
                    {item.status}
                  </span>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}