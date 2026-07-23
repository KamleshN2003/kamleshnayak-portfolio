const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="border-b border-cyan-500/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-extrabold tracking-wider text-cyan-400 transition-all duration-300 hover:scale-105 hover:text-cyan-300"
          >
            KN
          </a>

          {/* Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="relative text-gray-300 transition-all duration-300 hover:text-cyan-400
                  after:absolute after:left-0 after:-bottom-1 after:h-[2px]
                  after:w-0 after:bg-cyan-400 after:transition-all after:duration-300
                  hover:after:w-full"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Resume Button */}
          <a
            href="/resume.pdf"
            download
            className="hidden md:inline-flex items-center rounded-xl bg-cyan-500 px-5 py-2.5
            font-semibold text-black transition-all duration-300
            hover:scale-105 hover:bg-cyan-400
            hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]"
          >
            Download CV
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;