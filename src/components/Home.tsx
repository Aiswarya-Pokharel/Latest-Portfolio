
import { useState } from "react";
import { motion } from "framer-motion";

import { socialpaths } from "../data/social-links";
import profile from "../assets/profile/pic.jpg";

export default function Home() {
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex items-center overflow-hidden transition-colors duration-300"
    >
      {/* MAIN CONTENT */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 py-24 flex flex-col-reverse md:flex-row items-center justify-between gap-14">

        {/* INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center md:items-start text-center md:text-left max-w-2xl"
        >
          {/* Greeting */}
          <p className="text-base md:text-lg font-outfit font-medium text-[var(--color-secondary)] mb-4">
            Hello there! 👋
          </p>

          {/* Name */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            I'm {""}
            <span className="italic text-[var(--color-primary)]">
              Aiswarya Pokharel.
            </span>
          </h1>

          {/* Main Headline */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-outfit font-extrabold mt-5 leading-snug">
            Building ideas into{" "}
            <span className="text-[var(--color-secondary)]">
              meaningful digital experiences.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-[var(--color-text)] opacity-80">
            I'm a passionate Frontend Developer who enjoys creating
            beautiful, responsive, and user-friendly web applications.
            I love transforming creative ideas into meaningful digital
            experiences through code and design.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-8">
            <a
              href="#project"
              className="px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
            >
              Explore My Work 
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-[var(--color-primary)] text-[var(--color-primary)] font-semibold hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
            >
              Contact Me
            </a>
          </div>

          {/* SOCIAL MEDIA LINKS */}
          <div className="flex items-center gap-6 mt-9">
            {socialpaths.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.id}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className={`w-11 h-11 rounded-full bg-[var(--color-surface)] shadow-md flex items-center justify-center
                    ${item.className}
                    transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                >
                  <Icon size={26}/>
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* PROFILE IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative flex-shrink-0"
        >
          {/* Decorative Circle */}
          <div className="absolute inset-0 rounded-full border-2 border-[var(--color-primary)]/30 scale-110" />

          {/* Gradient Border */}
          <div className="p-[3px] rounded-full bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-accent)] shadow-2xl">
            <div className="rounded-full overflow-hidden w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 bg-[var(--color-surface)]">
              <img
                src={profile}
                alt="Aiswarya Pokharel"
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(true)}
                className={`w-full h-full object-cover hover:scale-105 transition-all duration-500 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
