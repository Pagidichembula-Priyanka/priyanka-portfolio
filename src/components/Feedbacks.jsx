import { motion } from "framer-motion";
import styles from "../styles";
import { credentials } from "../constants";
import { SectionWrapper } from "./hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Feedbacks = () => (
  <div className="rounded-[20px] bg-black-100">
    <div className="rounded-2xl bg-tertiary px-6 py-10 sm:px-10 sm:py-14">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Learning and participation</p>
        <h2 className={styles.sectionHeadText}>Credentials & activities.</h2>
      </motion.div>
    </div>

    <div className="-mt-6 grid gap-6 px-6 pb-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
      {credentials.map(({ title, detail, date, icon: Icon }, index) => (
        <motion.article
          key={`${title}-${detail}`}
          variants={fadeIn("up", "spring", index * 0.1, 0.7)}
          className="glass-panel min-h-[190px] rounded-2xl p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-violet/15 text-violet">
              <Icon size={24} aria-hidden="true" />
            </span>
            {date ? <span className="rounded-full bg-cyan/10 px-3 py-1 text-xs font-bold text-cyan">{date}</span> : null}
          </div>
          <h3 className="mt-5 text-lg font-bold leading-6 text-white">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-secondary">{detail}</p>
        </motion.article>
      ))}
    </div>
  </div>
);

export default SectionWrapper(Feedbacks, "credentials");
