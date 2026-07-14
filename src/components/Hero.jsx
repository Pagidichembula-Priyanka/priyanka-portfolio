import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import styles from "../styles";
import { profile } from "../constants";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative mx-auto h-screen min-h-[720px] w-full overflow-hidden">
      <div className={`${styles.paddingX} absolute inset-0 top-[112px] z-10 mx-auto flex max-w-7xl items-start gap-5`}>
        <div className="mt-5 flex flex-col items-center justify-center">
          <div className="h-5 w-5 rounded-full bg-violet shadow-[0_0_30px_rgba(145,94,255,0.9)]" />
          <div className="violet-gradient h-72 w-1 sm:h-80" />
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan sm:text-base">
            Portfolio
          </p>
          <h1 className={styles.heroHeadText}>
            Hi, I&apos;m <span className="gradient-text">Priyanka</span>
          </h1>
          <p className={`${styles.heroSubText} mt-3 max-w-2xl`}>
            Aspiring Machine Learning Engineer
            <span className="hidden sm:inline"> | </span>
            <br className="sm:hidden" /> Full Stack Developer
          </p>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-secondary sm:text-base">
            I build practical, user-focused AI applications, machine learning systems, APIs, and full-stack web experiences.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-violet px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet/25 transition hover:-translate-y-0.5 hover:bg-[#7f4ce1]"
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-cyan/10"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-secondary transition hover:border-cyan/50 hover:text-cyan"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-secondary transition hover:border-violet/50 hover:text-white"
            >
              <Github size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-secondary transition hover:border-cyan/50 hover:text-cyan"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-0 top-[255px] z-0 h-[68%] w-full sm:top-[150px] sm:h-[82%] lg:left-[34%] lg:top-[70px] lg:h-[92%] lg:w-[70%]">
        <ComputersCanvas />
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-secondary sm:flex"
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <span className="grid h-12 w-8 place-items-center rounded-full border-2 border-secondary/60">
          <motion.span
            animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </span>
      </a>
    </section>
  );
};

export default Hero;
