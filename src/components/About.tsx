import { motion } from "framer-motion";
import profile from "../assets/profile/aishu1.jpeg";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 md:px-8
      bg-[var(--color-background)]
      text-[var(--color-text)]
      transition-colors duration-300"
    >
      {/* Section Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          About{" "}
          <span className="text-[var(--color-secondary)]">Me</span>
        </h2>

        <div className="w-12 h-0.5 bg-gradient-to-r from-[#924399] to-[#007B7B] mx-auto mt-4 rounded-full" />
      </div>

      {/* About Content */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-14">

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex-shrink-0 relative"
        >
          <div className="absolute -top-3 -left-3 w-full h-full rounded-2xl border-8 border-[#A0522D] z-0" />

          <img
            src={profile}
            alt="Aiswarya Pokharel"
            className="relative z-10 w-64 h-64 md:w-72 md:h-72 object-cover rounded-2xl shadow-xl"
          />
        </motion.div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-5 max-w-2xl"
        >
          <p className="font-outfit text-base md:text-lg leading-relaxed opacity-90">
            I'm someone who enjoys turning ideas into practical and meaningful
            digital experiences. With a strong interest in frontend development,
            I enjoy creating clean, responsive, and user-friendly interfaces
            using{" "}
            <span className="font-semibold text-[var(--color-secondary)]">
              React
            </span>{" "}
            and{" "}
            <span className="font-semibold text-[var(--color-secondary)]">
              Tailwind CSS
            </span>
            .
          </p>

          <p className="font-outfit text-base md:text-lg leading-relaxed opacity-90">
            Beyond coding, I enjoy participating in hackathons, collaborating
            with others, exploring new technologies, and challenging myself
            with real-world problems. Every project and experience gives me
            an opportunity to learn, grow, and become a better developer.
          </p>

          <p className="font-outfit text-base md:text-lg leading-relaxed opacity-90">
            I believe in continuous learning, creative thinking, and building
            technology that makes a positive difference.
          </p>
        </motion.div>
      </div>

      {/* Bottom Divider */}
      <div className="max-w-5xl h-px bg-[#A0522D]/40 mt-16 mx-auto" />
    </section>
  );
}