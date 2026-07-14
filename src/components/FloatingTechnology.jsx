import { motion } from "framer-motion";

const desktopPositions = [
  { left: "8%", top: "14%" },
  { left: "27%", top: "8%" },
  { left: "49%", top: "7%" },
  { left: "70%", top: "13%" },
  { left: "87%", top: "34%" },
  { left: "83%", top: "67%" },
  { left: "66%", top: "83%" },
  { left: "43%", top: "84%" },
  { left: "21%", top: "77%" },
  { left: "9%", top: "54%" },
  { left: "25%", top: "40%" },
  { left: "72%", top: "43%" },
];

const FloatingTechnology = ({
  technology,
  index,
  reducedMotion = false,
  mobile = false,
}) => {
  if (!technology) {
    return null;
  }

  const Icon = technology.icon;

  /*
   * Prevents the complete page from crashing when an icon
   * is missing or incorrectly imported.
   */
  if (!Icon) {
    console.error(
      `Technology icon is missing for: ${technology.name}`,
      technology,
    );

    return (
      <div className="flex min-h-[110px] items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-center text-sm text-red-300">
        Icon missing for {technology.name}
      </div>
    );
  }

  const position =
    desktopPositions[index % desktopPositions.length];

  const floatDistance = 8 + (index % 4) * 2;
  const animationDuration = 3.8 + (index % 5) * 0.45;

  if (mobile) {
    return (
      <motion.article
        initial={{
          opacity: 0,
          y: 20,
          scale: 0.9,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.25,
        }}
        transition={{
          duration: 0.5,
          delay: index * 0.05,
        }}
        whileHover={
          reducedMotion
            ? undefined
            : {
                y: -6,
                scale: 1.04,
              }
        }
        className="group relative flex min-h-[118px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-5 shadow-[0_16px_45px_rgba(0,0,0,0.24)] backdrop-blur-xl"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(
              circle at 50% 30%,
              ${technology.color}2b,
              transparent 68%
            )`,
          }}
        />

        <div
          className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#0b1023]/90"
          style={{
            boxShadow: `0 14px 34px ${technology.color}30`,
          }}
        >
          <Icon
            aria-hidden="true"
            size={34}
            color={technology.logoColor || technology.color}
          />
        </div>

        <p className="relative mt-3 text-center text-sm font-bold tracking-wide text-white">
          {technology.name}
        </p>
      </motion.article>
    );
  }

  return (
    <motion.article
      aria-label={technology.name}
      className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
      style={position}
      initial={{
        opacity: 0,
        scale: 0.7,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        delay: index * 0.055,
        type: "spring",
        stiffness: 115,
        damping: 15,
      }}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [
                  0,
                  -floatDistance,
                  0,
                  floatDistance * 0.35,
                  0,
                ],
                rotate: [
                  0,
                  index % 2 === 0 ? 2 : -2,
                  0,
                ],
              }
        }
        transition={{
          duration: animationDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.12,
        }}
        whileHover={
          reducedMotion
            ? undefined
            : {
                scale: 1.12,
                y: -5,
              }
        }
        className="group relative flex min-w-[118px] cursor-default items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1023]/90 px-4 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.36)] backdrop-blur-xl"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(
              135deg,
              ${technology.color}20,
              transparent 58%
            )`,
            boxShadow: `0 0 34px ${technology.color}20`,
          }}
        />

        <div
          className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]"
          style={{
            boxShadow: `0 10px 28px ${technology.color}25`,
          }}
        >
          <Icon
            aria-hidden="true"
            size={28}
            color={technology.logoColor || technology.color}
          />
        </div>

        <span className="relative whitespace-nowrap text-sm font-bold tracking-wide text-white">
          {technology.name}
        </span>
      </motion.div>
    </motion.article>
  );
};

export default FloatingTechnology;