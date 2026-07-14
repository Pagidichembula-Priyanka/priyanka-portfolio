import { motion } from "framer-motion";
import styles from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "./hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Experience = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>What I have done so far</p>
      <h2 className={styles.sectionHeadText}>Technical experience.</h2>
    </motion.div>

    <div className="relative mt-14">
      <div className="absolute bottom-0 left-[27px] top-0 w-px bg-gradient-to-b from-violet via-cyan to-transparent sm:left-1/2" aria-hidden="true" />
      <div className="space-y-10">
        {experiences.map((experience, index) => {
          const Icon = experience.icon;
          return (
            <motion.article
              key={`${experience.companyName}-${experience.date}`}
              variants={fadeIn(index % 2 === 0 ? "right" : "left", "spring", index * 0.15, 0.8)}
              className="relative grid grid-cols-[56px_1fr] gap-5 sm:grid-cols-[1fr_72px_1fr] sm:gap-8"
            >
              <div className="hidden sm:block" />
              <div className="relative z-10 grid h-14 w-14 place-items-center rounded-full border-4 border-primary bg-tertiary text-cyan shadow-[0_0_35px_rgba(79,209,197,0.25)] sm:h-[72px] sm:w-[72px]">
                <Icon size={28} aria-hidden="true" />
              </div>
              <div className="card-gradient rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">{experience.title}</h3>
                    <p className="mt-1 text-base font-semibold text-secondary">{experience.companyName}</p>
                  </div>
                  <span className="text-sm font-bold text-cyan">{experience.date}</span>
                </div>
                <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-6 text-white-100 sm:text-[15px]">
                  {experience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </>
);

export default SectionWrapper(Experience, "experience");
