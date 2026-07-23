import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaEnvelope />,
    title: "Email",
    value: "nayakkamlesh2025@gmail.com",
    link: "mailto:nayakkamlesh2025@gmail.com",
  },
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    value: "+91 9090541708",
    link: "tel:+919090541708",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Location",
    value: "Bhubaneswar, Odisha, India",
    link: "#",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0b1120] text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 font-semibold">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Let's Work Together
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto leading-7">
            I'm actively seeking opportunities as a Python Developer,
            Software Engineer, Full Stack Developer, or Data Analyst.
            Feel free to reach out for collaborations, internships,
            or full-time roles.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactInfo.map((item) => (
              <a
                key={item.title}
                href={item.link}
                className="flex items-center gap-5 bg-[#111827] border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500 flex items-center justify-center text-black text-xl">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>

                  <p className="text-gray-400">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#111827] border border-cyan-500/20 rounded-3xl p-10"
          >
            <h3 className="text-3xl font-bold">
              Available For
            </h3>

            <ul className="mt-8 space-y-4 text-gray-300">
              <li>✅ Python Developer</li>
              <li>✅ Software Engineer</li>
              <li>✅ Full Stack Developer</li>
              <li>✅ Data Analyst</li>
            </ul>

            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/KamleshN2003"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 hover:bg-cyan-500 hover:text-black flex items-center justify-center text-2xl transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/kamlesh-nayak-b8b86a2b4/"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 hover:bg-cyan-500 hover:text-black flex items-center justify-center text-2xl transition"
              >
                <FaLinkedin />
              </a>

            </div>

            <a
              href="/resume.pdf"
              download
              className="mt-10 inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-4 rounded-xl transition"
            >
              <FaDownload />
              Download Resume
            </a>

          </motion.div>

        </div>

      </div>
    </section>
  );
}