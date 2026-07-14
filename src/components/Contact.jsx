import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";

import styles from "../styles";
import { profile } from "../constants";
import { slideIn } from "../utils/motion";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "./hoc";

const initialForm = {
  name: "",
  email: "",
  message: "",
  company: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "idle",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (status.type !== "idle") {
      setStatus({
        type: "idle",
        message: "",
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    /*
     * Honeypot protection.
     * Real users will not see or fill this field.
     */
    if (form.company) {
      setStatus({
        type: "success",
        message:
          "Thank you. Your message has been received.",
      });

      setForm(initialForm);
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message:
          "Please complete your name, email, and message.",
      });
      return;
    }

    if (!emailPattern.test(email)) {
      setStatus({
        type: "error",
        message:
          "Please enter a valid email address.",
      });
      return;
    }

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID;

    const templateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    const publicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const destinationEmail =
      import.meta.env.VITE_CONTACT_EMAIL ||
      profile.email;

    /*
     * Do not use a mailto fallback.
     * Show a configuration error instead.
     */
    if (!serviceId || !templateId || !publicKey) {
      console.error(
        "EmailJS configuration is missing. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to the root .env file.",
      );

      setStatus({
        type: "error",
        message:
          "The contact form is not configured yet. Please contact me using the email link above.",
      });

      return;
    }

    setLoading(true);

    setStatus({
      type: "idle",
      message: "",
    });

    try {
      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          to_name: profile.name,
          to_email: destinationEmail,
          subject: `New portfolio message from ${name}`,
          message,
        },
        {
          publicKey,
        },
      );

      if (response.status !== 200) {
        throw new Error(
          `EmailJS returned status ${response.status}: ${response.text}`,
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you. Your message was sent successfully.",
      });

      setForm(initialForm);
    } catch (error) {
      console.error(
        "EmailJS failed to send the message:",
        error,
      );

      setStatus({
        type: "error",
        message:
          "The message could not be sent right now. Please try again or use the email link above.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col-reverse gap-10 overflow-hidden xl:flex-row">
      <motion.div
        variants={slideIn(
          "left",
          "tween",
          0.1,
          0.8,
        )}
        className="card-gradient flex-[0.82] rounded-2xl p-6 sm:p-8"
      >
        <p className={styles.sectionSubText}>
          Get in touch
        </p>

        <h2 className={styles.sectionHeadText}>
          Contact.
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-3 text-sm text-secondary transition hover:border-cyan/40 hover:text-white"
          >
            <Mail
              size={18}
              className="text-cyan"
            />

            <span className="truncate">
              {profile.email}
            </span>
          </a>

          <a
            href={`tel:${profile.phoneLink}`}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-3 text-sm text-secondary transition hover:border-cyan/40 hover:text-white"
          >
            <Phone
              size={18}
              className="text-cyan"
            />

            <span>{profile.phoneDisplay}</span>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-3 text-sm text-secondary transition hover:border-violet/40 hover:text-white"
          >
            <Linkedin
              size={18}
              className="text-violet"
            />

            <span>LinkedIn</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-3 text-sm text-secondary transition hover:border-violet/40 hover:text-white"
          >
            <Github
              size={18}
              className="text-violet"
            />

            <span>GitHub</span>
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-6"
          noValidate
        >
          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">
              Your name
            </span>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="contact-input"
              autoComplete="name"
              required
              disabled={loading}
            />
          </label>

          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">
              Your email
            </span>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="contact-input"
              autoComplete="email"
              required
              disabled={loading}
            />
          </label>

          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">
              Your message
            </span>

            <textarea
              rows={7}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message"
              className="contact-input resize-y"
              required
              disabled={loading}
            />
          </label>

          <label
            className="sr-only-honeypot"
            aria-hidden="true"
          >
            Company

            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </label>

          {status.message ? (
            <p
              className={`rounded-xl border px-4 py-3 text-sm ${
                status.type === "success"
                  ? "border-cyan/30 bg-cyan/10 text-cyan"
                  : "border-red-400/30 bg-red-400/10 text-red-200"
              }`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-tertiary px-6 py-3 font-bold text-white shadow-md shadow-primary transition hover:-translate-y-0.5 hover:bg-violet disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send
              size={17}
              aria-hidden="true"
            />

            {loading
              ? "Sending..."
              : "Send message"}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn(
          "right",
          "tween",
          0.2,
          0.8,
        )}
        className="h-[350px] flex-1 md:h-[550px] xl:h-auto"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(
  Contact,
  "contact",
);