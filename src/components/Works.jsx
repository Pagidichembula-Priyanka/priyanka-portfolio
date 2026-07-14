import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import styles from "../styles";
import { profile, projects } from "../constants";
import { SectionWrapper } from "./hoc";
import { fadeIn, textVariant } from "../utils/motion";
import ProjectArtwork from "./ProjectArtwork";

const tagStyles = ["blue-text-gradient", "green-text-gradient", "orange-text-gradient", "violet-text-gradient"];

const ProjectCard = ({ index, name, date, description, tags, artwork }) => {
  const cardRef = useRef();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 160, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 160, damping: 18 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handlePointerMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      variants={fadeIn("up", "spring", index * 0.12, 0.75)}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="card-gradient w-full rounded-3xl p-5 shadow-card sm:w-[360px]"
    >
      <div className="relative h-[230px] w-full">
        <ProjectArtwork type={artwork} />
        <div className="absolute right-3 top-3 flex gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open GitHub profile for ${name}`}
            className="black-gradient grid h-10 w-10 place-items-center rounded-full text-white transition hover:scale-105"
          >
            <Github size={18} />
          </a>
        </div>
        <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-primary/75 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          {date}
        </span>
      </div>

      <div className="mt-5">
        <h3 className="text-[22px] font-bold leading-7 text-white">{name}</h3>
        <p className="mt-3 text-[14px] leading-6 text-secondary">{description}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag, tagIndex) => (
          <span key={tag} className={`text-[13px] font-semibold ${tagStyles[tagIndex % tagStyles.length]}`}>
            #{tag.replaceAll(" ", "")}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

const Works = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>My work</p>
      <h2 className={styles.sectionHeadText}>Projects.</h2>
    </motion.div>

    <div className="flex w-full">
      <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-3 max-w-3xl text-[17px] leading-[30px] text-secondary">
        These projects demonstrate my experience with machine learning pipelines, AI integrations, API development, full-stack applications, data processing, dashboards, web scraping, model tracking, and deployment workflows.
      </motion.p>
    </div>

    <div className="mt-16 flex flex-wrap justify-center gap-7 lg:justify-start">
      {projects.map((project, index) => (
        <ProjectCard key={project.name} index={index} {...project} />
      ))}
    </div>

    <motion.a
      variants={fadeIn("up", "tween", 0.2, 0.6)}
      href={profile.github}
      target="_blank"
      rel="noreferrer"
      className="mt-10 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:border-violet/50 hover:bg-violet/10"
    >
      View GitHub profile
      <ExternalLink size={16} aria-hidden="true" />
    </motion.a>
  </>
);

export default SectionWrapper(Works, "projects");
