import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

import { navItems } from "../data/navItems";
import { useTheme } from "../context/ThemeContext";
import logo from "../assets/logoo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [active, setActive] = useState<string>("Home");

  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 shadow-lg transition-all duration-300
        ${
          isDark
            ? "bg-[var(--color-navbar)] py-1 md:py-2"
            : scrolled
              ? "bg-[#0B2E33]/90 py-1 md:py-2"
              : "bg-[var(--color-navbar)] backdrop-blur-sm py-1 lg:py-3"
        }`}
    >
      <nav className="w-full max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="relative group flex items-center shrink-0">
          <img
            src={logo}
            alt="ऐश्वर्य - Aiswarya Pokharel"
            className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 rounded-md"
          />

          <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-[var(--color-secondary)] to-[var(--color-accent)] transition-all duration-300 rounded-full" />
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.path}
                onClick={() => setActive(item.name)}
                className={`relative text-lg font-outfit font-bold transition-colors duration-200 group
                  ${
                    active === item.name
                      ? "text-[var(--color-secondary)]"
                      : isDark || scrolled
                        ? "text-white hover:text-[var(--color-secondary)]"
                        : "text-[var(--color-primary)] hover:text-[var(--color-secondary)]"
                  }`}
              >
                {item.name}

                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[var(--color-secondary)] to-[var(--color-accent)] rounded-full transition-all duration-300
                    ${active === item.name ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={`w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200
              ${
                isDark
                  ? "bg-white/10 text-yellow-300 hover:bg-white/20"
                  : scrolled
                    ? "bg-white/10 text-white hover:bg-white/20"
                    : "bg-[var(--color-secondary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-secondary)]/20"
              }`}
          >
            {isDark ? <FaSun size={16} /> : <FaMoon size={16} />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
            className={`md:hidden w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-200
              ${
                isDark || scrolled
                  ? "bg-white/10 text-white hover:bg-white/20"
                  : "bg-[var(--color-secondary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-secondary)]/20"
              }`}
          >
            {menuOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className={`md:hidden absolute top-full left-0 w-full z-50 backdrop-blur-md shadow-xl border-t
              ${
                isDark
                  ? "bg-[var(--color-card)]/95 border-[var(--color-border)]"
                  : "bg-[var(--color-surface)]/95 border-[var(--color-border)]"
              }`}
          >
            <ul className="flex flex-col py-3 px-4">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      onClick={() => {
                        setActive(item.name);
                        setMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 px-5 py-3 text-sm font-medium rounded-lg transition-colors duration-200
                        ${
                          active === item.name
                            ? "text-[var(--color-secondary)] bg-[var(--color-secondary)]/10"
                            : "text-[var(--color-text)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/5"
                        }`}
                    >
                      <Icon size={16} />
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}