import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { navLinks, profile } from "../constants";
import styles from "../styles";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navigateTo = (id) => {
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <nav
      className={`${styles.paddingX} fixed top-0 z-50 flex w-full items-center py-4 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-primary/85 shadow-xl backdrop-blur-xl" : "bg-transparent"
      }`}
      aria-label="Primary navigation"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => {
            setActive("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="Priyanka Pagidichembula - back to top"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan to-violet text-lg font-black text-primary shadow-lg shadow-violet/20">
            P
          </span>
          <span className="hidden text-[17px] font-bold text-white sm:block">
            Priyanka <span className="text-secondary">Pagidichembula</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex list-none items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`text-[15px] font-medium transition-colors hover:text-white ${
                    active === link.id ? "text-white" : "text-secondary"
                  }`}
                  onClick={() => navigateTo(link.id)}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white transition hover:border-violet/60 hover:bg-violet/15"
            target="_blank"
            rel="noreferrer"
          >
            <Eye size={16} aria-hidden="true" />
            View Resume
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-4 top-[76px] z-50 rounded-2xl border border-white/10 bg-black-100/95 p-5 shadow-card backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="block rounded-xl px-4 py-3 text-base font-semibold text-secondary transition hover:bg-white/5 hover:text-white"
                    onClick={() => navigateTo(link.id)}
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.resume}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet px-4 py-3 font-bold text-white"
              target="_blank"
              rel="noreferrer"
            >
              <Eye size={18} aria-hidden="true" />
              View Resume
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;