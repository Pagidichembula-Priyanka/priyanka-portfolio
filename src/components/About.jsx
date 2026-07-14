import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import styles from "../styles";
import { education, services } from "../constants";
import { SectionWrapper } from "./hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, description, icon: Icon }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 180, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 18 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      variants={fadeIn("right", "spring", index * 0.12, 0.75)}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="green-pink-gradient w-full rounded-[22px] p-[1px] shadow-card xs:w-[250px]"
    >
      <div className="flex min-h-[250px] flex-col items-center justify-center rounded-[21px] bg-tertiary px-7 py-8 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/5 text-cyan ring-1 ring-white/10">
          <Icon size={32} aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-[20px] font-bold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-secondary">{description}</p>
      </div>
    </motion.article>
  );
};

const About = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>About me.</h2>
    </motion.div>

    <motion.p
      variants={fadeIn("", "", 0.1, 1)}
      className="mt-4 max-w-4xl text-[17px] leading-[30px] text-secondary"
    >
      Computer Science student with knowledge of Python, Machine Learning, Artificial Intelligence, and Prompt Engineering. I have developed AI-powered applications, chatbots, and data-driven solutions through academic and personal projects. I focus on learning and applying emerging technologies to real-world challenges while building practical, user-focused solutions through hands-on project development.
    </motion.p>

    <div className="mt-16 flex flex-wrap gap-7">
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service} />
      ))}
    </div>

    <motion.div variants={fadeIn("up", "tween", 0.2, 0.8)} className="mt-20">
      <div className="card-gradient rounded-3xl p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan">Education</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {education.map(({ institution, program, score, period, icon: Icon }) => (
            <article key={institution} className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.025] p-4 sm:p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet/15 text-violet">
                <Icon size={24} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                  <h3 className="font-bold leading-6 text-white">{institution}</h3>
                  <span className="shrink-0 text-sm font-semibold text-cyan">{period}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-secondary">{program} - {score}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.div>
  </>
);

export default SectionWrapper(About, "about");