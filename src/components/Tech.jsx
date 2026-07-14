import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { technologies } from "../constants";
import styles from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

import FloatingTechnology from "./FloatingTechnology";
import { SectionWrapper } from "./hoc";

const Tech = () => {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>
          Technologies I work with
        </p>

        <h2 className={styles.sectionHeadText}>
          Core skills.
        </h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 0.8)}
        className="mt-4 max-w-3xl text-[17px] leading-[30px] text-secondary"
      >
        A focused selection of the technologies used
        across my machine learning, artificial
        intelligence, backend, database, and full-stack
        projects.
      </motion.p>

      {/* Mobile and tablet */}
      <div className="mt-12 md:hidden">
        <div className="grid grid-cols-2 gap-4 xs:grid-cols-3 sm:grid-cols-4">
          {technologies.map((technology, index) => (
            <FloatingTechnology
              key={technology.name}
              technology={technology}
              index={index}
              reducedMotion={reducedMotion}
              mobile
            />
          ))}
        </div>
      </div>

      {/* Desktop */}
      <motion.div
        variants={fadeIn("up", "spring", 0.15, 0.9)}
        className="relative mt-14 hidden min-h-[610px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#070b1c] shadow-[0_35px_100px_rgba(0,0,0,0.34)] md:block"
      >
        {/* Purple background glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(145,94,255,0.18),transparent_38%)]" />

        {/* Grid lines */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.3] [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:42px_42px]" />

        {/* Inner orbit */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/20" />

        {/* Outer orbit */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10" />

        {/* Center circle */}
        <motion.div
          className="absolute left-1/2 top-1/2 z-10 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#090d20]/95 text-center shadow-[0_0_90px_rgba(145,94,255,0.35)] backdrop-blur-xl"
          animate={
            reducedMotion
              ? undefined
              : {
                  boxShadow: [
                    "0 0 70px rgba(145,94,255,0.24)",
                    "0 0 105px rgba(79,209,197,0.28)",
                    "0 0 70px rgba(145,94,255,0.24)",
                  ],
                }
          }
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <strong className="text-center text-2xl font-black uppercase tracking-[0.28em] text-cyan-300 sm:text-3xl">
            My Toolkit
          </strong>
        </motion.div>

        {/* Floating technology logos */}
        {technologies.map((technology, index) => (
          <FloatingTechnology
            key={technology.name}
            technology={technology}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}
      </motion.div>
    </>
  );
};

export default SectionWrapper(Tech, "skills");