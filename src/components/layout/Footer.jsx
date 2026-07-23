import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-cyan-500/20 bg-[#020617] text-white">

      <div className="mx-auto max-w-7xl px-6 py-14">

        {/* Top */}

        <div className="flex flex-col items-center justify-between gap-10 md:flex-row">

          {/* Left */}

          <div>

            <h2 className="text-3xl font-bold">
              Kamlesh <span className="text-cyan-400">Nayak</span>
            </h2>

            <p className="mt-3 max-w-md leading-7 text-gray-400">
              Python Developer • Data Analyst • Full Stack Developer

              <br />

              Passionate about building scalable applications,
              AI-powered solutions, and solving real-world problems.
            </p>

          </div>

          {/* Social */}

          <div className="flex gap-5">

            <motion.a
              whileHover={{ y: -5, scale: 1.15 }}
              href="https://github.com/KamleshN2003"
              target="_blank"
              rel="noreferrer"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-500/20 bg-slate-900 text-2xl text-cyan-400 transition hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              <FaGithub />
            </motion.a>

            <motion.a
              whileHover={{ y: -5, scale: 1.15 }}
              href="https://www.linkedin.com/in/kamlesh-nayak-b8b86a2b4/"
              target="_blank"
              rel="noreferrer"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-500/20 bg-slate-900 text-2xl text-cyan-400 transition hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              <FaLinkedin />
            </motion.a>

            <motion.a
              whileHover={{ y: -5, scale: 1.15 }}
              href="mailto:nayakkamlesh2025@gmail.com"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-500/20 bg-slate-900 text-2xl text-cyan-400 transition hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              <FaEnvelope />
            </motion.a>

          </div>

        </div>

        {/* Divider */}

        <div className="my-10 h-px bg-cyan-500/20"></div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-4 text-center text-gray-400 md:flex-row">

          <p>
            © 2026 Kamlesh Nayak. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2">
            Built with

            <span className="font-semibold text-cyan-400">
              React
            </span>

            +

            <span className="font-semibold text-cyan-400">
              Tailwind CSS
            </span>

            <FaHeart className="text-red-500" />
          </p>

        </div>

      </div>

    </footer>
  );
}