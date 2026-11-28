
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaAngleLeft,
  FaAngleRight,
  FaCalendarAlt,
} from "react-icons/fa";

import { achievements } from "../data/achievements";

export default function Achievements() {
  const [current, setCurrent] = useState<number>(0);
  const [showPhoto, setShowPhoto] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = achievements.length;

  const go = useCallback(
    (dir: number) => {
      setCurrent((previous) => (previous + dir + total) % total);
      setShowPhoto(false);
    },
    [total]
  );

  // Automatic carousel
  useEffect(() => {
    if (isHovered) return;

    timerRef.current = setTimeout(() => {
      go(1);
    }, 6000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [current, isHovered, go]);

  const item = achievements[current];

  const selectAchievement = (index: number) => {
    setCurrent(index);
    setShowPhoto(false);
  };

  return (
    <section
      id="achievements"
      className="px-4 sm:px-6 py-16 sm:py-20
        bg-[var(--color-background)]
        text-[var(--color-text)]
        transition-colors duration-300"
    >
      {/* Section Heading */}
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Certificates &amp;{" "}
          <span className="italic text-[var(--color-secondary)]">
            Achievements
          </span>
        </h2>

        <div className="w-12 h-0.5 bg-gradient-to-r from-[#924399] to-[#007B7B] mx-auto mt-4 rounded-full" />
      </div>

      {/* Achievement Card */}
      <div
        className="max-w-4xl mx-auto rounded-xl sm:rounded-2xl
          overflow-hidden shadow-lg sm:shadow-2xl
          bg-[var(--color-surface)]
          flex flex-col md:flex-row relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setShowPhoto(false);
        }}
      >
        {/* Top Gradient Border */}
        <div className="absolute top-0 left-0 right-0 h-[3px]
          bg-gradient-to-r from-[#924399] to-[#007B7B] z-20"
        />

        {/* Image and Certificate */}
        <div
          className="relative h-48 sm:h-60 md:h-auto md:w-[44%]
            overflow-hidden cursor-pointer flex-shrink-0 group"
          onClick={() => setShowPhoto((previous) => !previous)}
        >
          {/* Achievement Photo */}
          {item.images[0] && (
            <motion.img
              key={`photo-${current}`}
              src={item.images[0]}
              alt={`${item.title} event`}
              className="absolute inset-0 w-full h-full object-cover"
              animate={{ opacity: showPhoto ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            />
          )}

          {/* Certificate */}
          <AnimatePresence>
            {!showPhoto && (
              <motion.div
                className="absolute inset-0 bg-black/75 backdrop-blur-md
                  flex flex-col items-center justify-center gap-2 sm:gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {item.images[1] ? (
                  <>
                    <img
                      src={item.images[1]}
                      alt={`${item.title} certificate`}
                      className="w-[72%] sm:w-4/5 h-[62%] sm:h-[68%]
                        object-contain rounded-lg sm:rounded-xl shadow-2xl"
                    />

                    <span className="text-[8px] sm:text-[10px]
                      tracking-[2px] sm:tracking-[3px]
                      uppercase text-white/50"
                    >
                      Certificate of Achievement
                    </span>
                  </>
                ) : (
                  <span className="text-white/40 text-xs sm:text-sm">
                    Coming Soon
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Previous Button */}
          <button
            type="button"
            aria-label="Previous achievement"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10
              w-8 h-8 sm:w-9 sm:h-9 rounded-full
              flex items-center justify-center
              bg-white/20 border border-white/30 text-white
              md:opacity-0 md:group-hover:opacity-100
              transition-all duration-300
              hover:bg-[#924399]/70 active:scale-90"
          >
            <FaAngleLeft />
          </button>

          {/* Next Button */}
          <button
            type="button"
            aria-label="Next achievement"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10
              w-8 h-8 sm:w-9 sm:h-9 rounded-full
              flex items-center justify-center
              bg-white/20 border border-white/30 text-white
              md:opacity-0 md:group-hover:opacity-100
              transition-all duration-300
              hover:bg-[#924399]/70 active:scale-90"
          >
            <FaAngleRight />
          </button>

          <p className="absolute bottom-2 left-0 right-0
            text-center text-[8px] sm:text-[10px]
            text-white/60 md:hidden z-10"
          >
            Tap image to toggle
          </p>
        </div>

        {/* Achievement Details */}
        <div
          className="flex-1 p-5 sm:p-6 md:p-10 flex flex-col justify-center"
          onMouseEnter={() => setShowPhoto(true)}
          onMouseLeave={() => setShowPhoto(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              {/* Tag */}
              <span className="inline-block px-3 py-1 rounded-full
                bg-[var(--color-primary)]/10
                text-[var(--color-primary)]
                text-[10px] sm:text-xs font-medium mb-3 sm:mb-4"
              >
                {item.tag}
              </span>

              {/* Title */}
              <h3 className="text-lg sm:text-xl md:text-[1.65rem]
                font-bold leading-snug mb-2"
              >
                {item.title}
              </h3>

              {/* Subtitle */}
              <p className="text-[9px] sm:text-[11px]
                uppercase tracking-widest opacity-50
                font-medium mb-3"
              >
                {item.subtitle}
              </p>

              {/* Date */}
              {item.date && (
                <div className="flex items-center gap-2
                  text-[var(--color-secondary)]
                  text-[11px] sm:text-sm font-medium mb-4 sm:mb-5"
                >
                  <FaCalendarAlt size={12} />
                  {item.date}
                </div>
              )}

              <div className="w-8 h-0.5
                bg-gradient-to-r from-[#924399] to-[#007B7B]
                rounded-full mb-4"
              />

              {/* Description */}
              <p className="text-xs sm:text-sm leading-relaxed opacity-70
                line-clamp-4 sm:line-clamp-none"
              >
                {item.desc}
              </p>

              <p className="mt-4 sm:mt-6 text-[9px]
                uppercase tracking-widest opacity-40 hidden md:block"
              >
                Hover to view photo · Click image to toggle
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="flex justify-center gap-2 mt-6 sm:mt-7 flex-wrap px-4">
        {achievements.map((achievement, index) => (
          <button
            key={achievement.id}
            type="button"
            aria-label={`Show achievement ${index + 1}: ${achievement.title}`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => selectAchievement(index)}
            className={`h-[7px] rounded-full cursor-pointer
              transition-all duration-300
              ${
                index === current
                  ? "w-6 bg-gradient-to-r from-[#924399] to-[#007B7B]"
                  : "w-[7px] bg-gray-300 hover:bg-gray-400"
              }`}
          />
        ))}
      </div>

      {/* Bottom Divider */}
      <div className="max-w-5xl h-px bg-[#A0522D]/40 mt-16 mx-auto" />
    </section>
  );
}
