import { motion } from "framer-motion";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 px-4 sm:px-6
      bg-[var(--color-background)]
      text-[var(--color-text)]
      transition-colors duration-300"
    >
      {/* Section Heading */}
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          My{" "}
          <span className="italic text-[var(--color-secondary)]">
            Skills
          </span>
        </h2>

        <div className="w-12 h-0.5 bg-gradient-to-r from-[#924399] to-[#007B7B] mx-auto mt-4 rounded-full" />
      </div>

      {/* Skills Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="group relative
              bg-[var(--color-surface)]
              rounded-xl sm:rounded-2xl
              p-3 sm:p-4 md:p-5
              flex flex-col items-center justify-center gap-3
              shadow-sm hover:shadow-lg
              transition-all duration-300
              cursor-default overflow-hidden"
          >
            {/* Skill Hover Background */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
              style={{ backgroundColor: skill.color }}
            />

            {/* Skill Icon */}
            <img
              src={skill.icon}
              alt={skill.name}
              loading="lazy"
              className="relative z-10 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain transition-transform duration-300 group-hover:scale-110"
            />

            {/* Skill Name */}
            <p className="relative z-10 text-[10px] sm:text-xs md:text-sm font-semibold opacity-80 group-hover:opacity-100 transition-opacity duration-200 text-center leading-tight">
              {skill.name}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom Divider */}
      <div className="max-w-5xl h-px bg-[#A0522D]/40 mt-16 mx-auto" />
    </section>
  );
}