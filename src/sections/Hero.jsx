import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

import profile from "../assets/images/profile.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#020617] text-white"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 lg:px-10">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <p className="mb-5 inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">
              👋 Hello, I'm
            </p>

            {/* Name */}
            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Kamlesh
              <br />
              <span className="text-cyan-400">
                Nayak
              </span>
            </h1>

            {/* Typing */}
            <div className="mt-6 h-12 text-2xl font-semibold text-cyan-300 lg:text-3xl">
              <TypeAnimation
                sequence={[
                  "Python Developer",
                  2000,
                  "Machine Learning Enthusiast",
                  2000,
                  "Data Science Learner",
                  2000,
                ]}
                wrapper="span"
                speed={40}
                cursor={true}
                repeat={Infinity}
              />
            </div>

            {/* Description */}
            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
              Passionate Python Developer with a strong interest in
              Machine Learning, Data Science, and modern web technologies.
              I enjoy building real-world applications, solving problems,
              and continuously learning new technologies.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-7 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]"
              >
                <FaDownload />
                Resume
              </a>

              <a
                href="https://github.com/KamleshN2003"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500 px-7 py-3 font-semibold text-cyan-300 transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:bg-cyan-500 hover:text-black"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/kamlesh-nayak-b8b86a2b4/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500 px-7 py-3 font-semibold text-cyan-300 transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:bg-cyan-500 hover:text-black"
              >
                <FaLinkedin />
                LinkedIn
              </a>

            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative">

              {/* Glow */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.35, 0.6, 0.35],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute inset-0 rounded-full bg-cyan-400 blur-[110px]"
              />

              {/* Image */}
              <motion.img
                src={profile}
                alt="Kamlesh Nayak"
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  scale: 1.05,
                  rotate: 1,
                }}
                className="relative w-80 rounded-[2rem] border-4 border-cyan-400 shadow-[0_0_60px_rgba(34,211,238,0.35)] transition-all duration-500 md:w-[420px]"
              />

            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          y: [0, 10, 0],
        }}
        transition={{
          delay: 1,
          duration: 1.8,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center"
      >
        <span className="text-xs uppercase tracking-[4px] text-gray-400">
          Scroll Down
        </span>

        <div className="mt-3 h-10 w-[2px] rounded-full bg-gradient-to-b from-cyan-300 to-transparent" />
      </motion.div>

    </section>
  );
}

export default Hero;