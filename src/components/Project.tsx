
import { useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

import { projects } from "../data/project";

export default function Project() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="project"
      className="py-16 sm:py-20 px-4 sm:px-6
      bg-[var(--color-background)]
      text-[var(--color-text)]
      transition-colors duration-300"
    >
      {/* Section Heading */}
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Featured{" "}
          <span className="italic text-[var(--color-secondary)]">
            Projects
          </span>
        </h2>

        <div className="w-12 h-0.5 bg-gradient-to-r from-[#924399] to-[#007B7B] mx-auto mt-4 rounded-full" />
      </div>

      {/* Projects Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.1 }}
            whileTap={{ scale: 0.98 }}
            onMouseEnter={() => setActive(project.id)}
            onMouseLeave={() => setActive(null)}
            onClick={() =>
              setActive(active === project.id ? null : project.id)
            }
            className="group relative flex flex-col overflow-hidden
              rounded-xl bg-[var(--color-surface)]
              shadow-md hover:shadow-xl
              transition-shadow duration-300 cursor-pointer"
          >
            {/* Project Image */}
            <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden">
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                loading="lazy"
                className="w-full h-full object-cover
                  transition-transform duration-500
                  group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div
                className={`absolute inset-0 bg-black/55
                  flex items-center justify-center
                  transition-opacity duration-300
                  ${
                    active === project.id
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
              >
                {project.path ? (
                  <a
                    href={project.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="flex items-center gap-2
                      px-5 py-2 bg-white text-[#924399]
                      text-sm font-semibold rounded-full
                      hover:bg-[#924399] hover:text-white
                      transition-all duration-200"
                  >
                    <FiExternalLink size={15} />
                    View Live
                  </a>
                ) : (
                  <span
                    className="px-4 py-2 bg-white/20
                      border border-white/40 text-white
                      text-sm rounded-full"
                  >
                    Coming Soon
                  </span>
                )}
              </div>
            </div>

            {/* Project Details */}
            <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-1">
              <h3 className="text-base sm:text-lg font-bold mb-2">
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed opacity-70 mb-4 flex-1">
                {project.description}
              </p>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="px-3 py-1 text-xs font-medium
                      rounded-full
                      bg-[var(--color-primary)]/10
                      text-[var(--color-primary)]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Divider */}
      <div className="max-w-5xl h-px bg-[#A0522D]/40 mt-16 mx-auto" />
    </section>
  );
}
