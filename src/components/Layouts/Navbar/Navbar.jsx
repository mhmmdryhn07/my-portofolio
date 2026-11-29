import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const menus = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Portfolio", link: "#portfolio" },
  { name: "Tech Stack", link: "#tech-stack" },
  { name: "Certificate", link: "#certificate" },
  { name: "Contact", link: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-regal-blue text-white shadow-md">
      <div className="max-w-6xl mx-auto h-20 px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-bold text-2xl lg:text-3xl tracking-wide" onClick={() => setIsOpen(false)}>
          Muhamad Reyhan
          <span className="text-sky-300">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {menus.map((menu) => (
            <a key={menu.name} href={menu.link} className="font-semibold text-sm xl:text-base hover:text-sky-300 transition duration-300">
              {menu.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button type="button" onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-2xl p-2 hover:text-sky-300 transition" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden bg-regal-blue overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-5" : "max-h-0"}`}>
        <div className="flex flex-col px-6">
          {menus.map((menu) => (
            <a key={menu.name} href={menu.link} onClick={() => setIsOpen(false)} className="py-3 font-semibold border-b border-white/10 hover:text-sky-300 transition">
              {menu.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
