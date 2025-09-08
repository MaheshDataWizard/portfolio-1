import React, { useState } from 'react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "HOME" },
    { id: "intro", label: "INTRO" },
    { id: "education", label: "EDUCATION" },
    { id: "skills", label: "SKILLS" },
    { id: "certificates", label: "CERTIFICATES" },
    { id: "my-work", label: "MY-WORK" },
    { id: "contact", label: "CONTACT" },
  ];

  const baseStyle =
    "border-2 border-transparent py-1 px-2 rounded-md transition-all duration-100 hover:border-pink-500";

  return (
    <div className="flex items-center justify-between max-sm:px-4 sm:px-20 py-4 text-sm shadow-md relative">
      {/* Logo */}
      <p
        id="home"
        className="inline rounded-md px-2 text-xl font-medium text-white bg-pink-500"
      >
        ranjit.K
      </p>

      {/* Desktop Menu */}
      <ul className="hidden sm:flex gap-5">
        {navItems.map((item) => (
          <li key={item.id} className={baseStyle}>
            <a href={`#${item.id}`}>{item.label}</a>
          </li>
        ))}
      </ul>

      {/* Desktop Button */}
      <button className="hidden sm:flex text-white bg-pink-500 py-1 px-2 rounded-md hover:bg-pink-600">
        CONNECT WITH ME
      </button>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="sm:hidden bg-pink-500 py-1 px-2 rounded-md text-white hover:bg-pink-600"
      >
        {menuOpen ? "Close" : "Menu"}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="absolute right-4 top-16 left-5 flex flex-col gap-3 bg-white shadow-md p-4 rounded-md sm:hidden z-50">
          {navItems.map((item) => (
            <li onClick={()=>setMenuOpen(false)} key={item.id} className={baseStyle}>
              <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <button className="max-sm:hidden bg-pink-500 text-white py-1 px-2 rounded-md hover:bg-pink-600">
            CONNECT WITH ME
          </button>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
