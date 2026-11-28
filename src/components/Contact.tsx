
import { useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";

import { contactDetails } from "../data/contactDetails";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

type FocusedField = keyof ContactForm | null;

export default function Contact() {
  const [focused, setFocused] = useState<FocusedField>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [sending, setSending] = useState<boolean>(false);

  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSending(true);
    setError(false);
    setSubmitted(false);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        message: "",
      });

      window.setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      console.error("Email sending failed:", err);
      setError(true);

      window.setTimeout(() => setError(false), 3000);
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 sm:px-6 py-16 sm:py-20
        bg-[var(--color-background)]
        text-[var(--color-text)]
        transition-colors duration-300"
    >
      {/* Section Heading */}
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Let's{" "}
          <span className="italic text-[var(--color-secondary)]">
            Connect
          </span>
        </h2>

        <div className="w-12 h-0.5 bg-gradient-to-r from-[#924399] to-[#007B7B] mx-auto mt-4 rounded-full" />
      </div>

      {/* Contact Content */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-start">

        {/* Contact Information */}
        <div>
          <p className="italic font-semibold text-sm sm:text-base
            border-b border-[var(--color-text)]/20
            pb-5 mb-6 sm:mb-8 leading-relaxed opacity-90"
          >
            "Open to new opportunities,
            <br />
            collaborations, and conversations."
          </p>

          <div className="space-y-1 sm:space-y-2">
            {contactDetails.map((detail) => {
              const content = (
                <>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg
                    bg-[var(--color-surface)] shadow
                    flex items-center justify-center flex-shrink-0"
                  >
                    <img
                      src={detail.icon}
                      alt=""
                      loading="lazy"
                      className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="uppercase text-[9px] sm:text-xs
                      tracking-[2px] font-bold opacity-80"
                    >
                      {detail.name}
                    </div>

                    <div className="text-xs sm:text-sm opacity-70 truncate">
                      {detail.value}
                    </div>
                  </div>
                </>
              );

              return detail.link ? (
                <a
                  key={detail.id}
                  href={detail.link}
                  target={
                    detail.link.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel={
                    detail.link.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4
                    rounded-xl transition-all duration-200
                    hover:bg-[#f2f0ef]
                    hover:shadow-md hover:translate-x-1
                    active:scale-[0.98]"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={detail.id}
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4
                    rounded-xl"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl
          shadow-lg sm:shadow-xl p-5 sm:p-8
          bg-[var(--color-surface)]"
        >
          <div className="absolute top-0 left-0 right-0 h-[3px]
            bg-gradient-to-r from-[#924399] to-[#007B7B]"
          />

          <h3 className="text-base sm:text-xl font-bold mb-1">
            Send a Message
          </h3>

          <p className="text-xs sm:text-sm opacity-60 mb-5 sm:mb-6">
            I'll get back to you as soon as possible.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

              {/* Name */}
              <div
                className={`space-y-1 ${
                  focused === "name"
                    ? "text-[var(--color-primary)]"
                    : "opacity-70"
                }`}
              >
                <label
                  htmlFor="contact-name"
                  className="text-[10px] sm:text-xs font-bold uppercase tracking-[1.5px]"
                >
                  Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-3 py-2.5 sm:p-3 text-sm rounded-lg
                    border border-[var(--color-text)]/15
                    bg-[var(--color-background)]
                    text-[var(--color-text)]
                    focus:border-[var(--color-primary)]
                    focus:ring-2 focus:ring-[var(--color-primary)]/10
                    outline-none transition"
                />
              </div>

              {/* Email */}
              <div
                className={`space-y-1 ${
                  focused === "email"
                    ? "text-[var(--color-primary)]"
                    : "opacity-70"
                }`}
              >
                <label
                  htmlFor="contact-email"
                  className="text-[10px] sm:text-xs font-bold uppercase tracking-[1.5px]"
                >
                  Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-3 py-2.5 sm:p-3 text-sm rounded-lg
                    border border-[var(--color-text)]/15
                    bg-[var(--color-background)]
                    text-[var(--color-text)]
                    focus:border-[var(--color-primary)]
                    focus:ring-2 focus:ring-[var(--color-primary)]/10
                    outline-none transition"
                />
              </div>
            </div>

            {/* Message */}
            <div
              className={`space-y-1 ${
                focused === "message"
                  ? "text-[var(--color-primary)]"
                  : "opacity-70"
              }`}
            >
              <label
                htmlFor="contact-message"
                className="text-[10px] sm:text-xs font-bold uppercase tracking-[1.5px]"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                rows={4}
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                required
                className="w-full px-3 py-2.5 sm:p-3 text-sm rounded-lg
                  border border-[var(--color-text)]/15
                  bg-[var(--color-background)]
                  text-[var(--color-text)]
                  focus:border-[var(--color-primary)]
                  focus:ring-2 focus:ring-[var(--color-primary)]/10
                  outline-none transition resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={sending}
              className="w-full py-2.5 sm:py-3 rounded-lg text-white
                text-sm sm:text-base font-semibold tracking-[1px]
                bg-[var(--color-secondary)]
                hover:opacity-90 active:scale-[0.98]
                transition-all duration-200
                disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? "Sending..." : "Send a Message"}
            </button>

            {/* Success Message */}
            {submitted && (
              <div
                role="status"
                className="text-green-600 text-xs sm:text-sm
                  bg-green-50 border border-green-200
                  rounded-lg p-3"
              >
                Message sent! I'll be in touch soon.
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="text-red-600 text-xs sm:text-sm
                  bg-red-50 border border-red-200
                  rounded-lg p-3"
              >
                Something went wrong. Please try again.
              </div>
            )}
          </form>
        </div>
      </div>

    </section>
  );
}
