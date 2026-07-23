import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode, FaBrain, FaMapMarkerAlt } from "react-icons/fa";

function About() {
  const cards = [
    {
      icon: <FaGraduationCap />,
      title: "Education",
      value: "MCA",
      desc: "KIIT University",
    },
    {
      icon: <FaLaptopCode />,
      title: "Projects",
      value: "10+",
      desc: "Real World Projects",
    },
    {
      icon: <FaBrain />,
      title: "Skills",
      value: "Python • SQL • C • JAVA " ,
      desc: "Machine Learning",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Odisha",
      desc: "India",
    },
  ];

  return (
    <section
      id="about"
      className="bg-[#020617] text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Get to Know Me
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Hi, I'm <span className="text-cyan-400">Kamlesh Nayak</span>
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              I recently completed my MCA and I'm passionate about Python,
              Machine Learning, Data Science, and Artificial Intelligence.
            </p>

            <p className="text-gray-300 leading-8 text-lg mt-6">
              I enjoy solving real-world problems, building scalable
              applications, and continuously improving my programming,
              analytical, and software development skills.
            </p>

            <p className="text-gray-300 leading-8 text-lg mt-6">
              My goal is to begin my career as a Python Developer or
              Data Science professional while continuing to explore
              modern AI technologies.
            </p>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-6 shadow-lg hover:border-cyan-400 transition-all duration-300"
              >
                <div className="text-4xl text-cyan-400 mb-5">
                  {card.icon}
                </div>

                <h4 className="text-xl font-bold">
                  {card.title}
                </h4>

                <p className="text-cyan-400 text-lg mt-2 font-semibold">
                  {card.value}
                </p>

                <p className="text-gray-400 mt-2">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;