import { motion } from "framer-motion";
import styles from "../../styles";
import { staggerContainer } from "../../utils/motion";

const SectionWrapper = (Component, idName) => {
  const WrappedSection = () => (
    <motion.section
      variants={staggerContainer(0.1, 0.05)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      className={`${styles.padding} mx-auto max-w-7xl relative z-0`}
    >
      {idName ? <span className="hash-span" id={idName} aria-hidden="true" /> : null}
      <Component />
    </motion.section>
  );

  WrappedSection.displayName = `SectionWrapper(${Component.displayName || Component.name || "Component"})`;
  return WrappedSection;
};

export default SectionWrapper;
