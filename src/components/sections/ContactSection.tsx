import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useState } from "react";
import {
  CONTACT_CONTENT,
  type ContactSubmission,
} from "../../data/a3flowContent";
import {
  HairlineDraw,
  MagneticButton,
  MaskedLineReveal,
  STUDIO_EASE,
} from "../ui/MotionPrimitives";

interface ContactSectionProps {
  onSubmit?: (submission: ContactSubmission) => Promise<void> | void;
}

const HORIZON_MONTHS = [
  { label: "Jan", status: "Active", fill: 0.78 },
  { label: "Feb", status: "Active", fill: 0.62 },
  { label: "Mar", status: "Open", fill: 0.25 },
  { label: "Apr", status: "Open", fill: 0.12 },
  { label: "May", status: "Open", fill: 0.08 },
  { label: "Jun", status: "Open", fill: 0.08 },
] as const;

export function ContactSection({ onSubmit }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState<string>(CONTACT_CONTENT.scopes[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorText("Please fill in your name, email, and project overview.");
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("error");
      setErrorText("Please enter a valid email address.");
      return;
    }

    if (!onSubmit) {
      setStatus("error");
      setErrorText(
        "Direct form submission is not yet connected — please email us or reach out via Fiverr."
      );
      return;
    }

    setStatus("submitting");
    setErrorText(null);
    try {
      await onSubmit({ name, email, scope, message });
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorText(CONTACT_CONTENT.errorMessage);
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-12 lg:gap-16">
        <HairlineDraw />

        <div className="flex flex-col gap-4">
          <h2
            id="contact-heading"
            className="m-0 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.04em] text-[var(--a3-ink)]"
          >
            <MaskedLineReveal>Have an idea?</MaskedLineReveal>
            <MaskedLineReveal delay={0.08}>
              <span className="font-light text-[var(--a3-mute)]">
                Let’s move it.
              </span>
            </MaskedLineReveal>
          </h2>
          <p className="m-0 max-w-xl text-base leading-[1.65] text-[var(--a3-soft)]">
            {CONTACT_CONTENT.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-x-12">
          {/* Left: Availability Horizon & Direct Channels */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            {/* Sequential Scroll-Triggered 6-Month Availability Horizon */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--a3-ink)]">
                  Studio Availability Rhythm
                </span>
                <span className="text-[var(--a3-mute)]">
                  Accepting select commissions · Worldwide
                </span>
              </div>
              <ol className="m-0 grid list-none grid-cols-3 gap-2.5 p-0 sm:grid-cols-6">
                {HORIZON_MONTHS.map((m, idx) => (
                  <li key={m.label} className="flex flex-col gap-2">
                    <div
                      aria-hidden="true"
                      className="relative flex h-20 items-end overflow-hidden rounded-xl border border-[var(--a3-line)] bg-[var(--a3-surface)] p-1"
                    >
                      <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.72,
                          delay: idx * 0.07,
                          ease: STUDIO_EASE,
                        }}
                        style={{ height: `${Math.round(m.fill * 100)}%` }}
                        className={`w-full origin-bottom rounded-lg ${
                          m.status === "Active"
                            ? "bg-[var(--a3-ink)]"
                            : "bg-[var(--a3-line-strong)]/45"
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[var(--a3-ink)]">
                        {m.label}
                      </span>
                      <span className="text-[var(--a3-mute)]">{m.status}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Fiverr & Direct Channels */}
            <div className="flex flex-col gap-5 pt-2">
              <HairlineDraw />
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton strength={0.2}>
                  <a
                    href={CONTACT_CONTENT.fiverrUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-2.5 pl-5 pr-2.5 text-sm font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-88"
                  >
                    <span>{CONTACT_CONTENT.fiverrLabel}</span>
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)]">
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </span>
                  </a>
                </MagneticButton>
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="a3-link-line text-sm font-medium text-[var(--a3-ink)]"
                >
                  <span>{CONTACT_CONTENT.email}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--a3-mute)]">
                {CONTACT_CONTENT.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--a3-soft)] transition-colors hover:text-[var(--a3-ink)]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                ))}
                <span>·</span>
                <span>{CONTACT_CONTENT.slaNote}</span>
              </div>
            </div>
          </div>

          {/* Right: Sleek Underline Inquiry Form */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: STUDIO_EASE }}
                  className="flex flex-col items-start gap-4 rounded-2xl border border-[var(--a3-line)] bg-[var(--a3-surface)] p-8"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--a3-ink)] text-[var(--a3-on-ink)]">
                    <Check aria-hidden="true" className="size-5" />
                  </span>
                  <p className="m-0 font-display text-xl font-medium text-[var(--a3-ink)]">
                    Message sent.
                  </p>
                  <p className="m-0 text-sm leading-[1.65] text-[var(--a3-soft)]">
                    {CONTACT_CONTENT.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 cursor-pointer border-0 bg-transparent p-0 text-sm font-medium text-[var(--a3-ink)] underline underline-offset-4"
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-7"
                >
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium text-[var(--a3-mute)]"
                    >
                      {CONTACT_CONTENT.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      disabled={isSubmitting}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder={CONTACT_CONTENT.namePlaceholder}
                      className="border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-0 py-3 text-base text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/60 focus:border-[var(--a3-ink)] focus:outline-none disabled:opacity-55"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium text-[var(--a3-mute)]"
                    >
                      {CONTACT_CONTENT.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      disabled={isSubmitting}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder={CONTACT_CONTENT.emailPlaceholder}
                      className="border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-0 py-3 text-base text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/60 focus:border-[var(--a3-ink)] focus:outline-none disabled:opacity-55"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <span className="text-xs font-medium text-[var(--a3-mute)]">
                      {CONTACT_CONTENT.scopeLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_CONTENT.scopes.map((option) => {
                        const active = scope === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => setScope(option)}
                            aria-pressed={active}
                            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-55 ${
                              active
                                ? "bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                                : "border border-[var(--a3-line)] text-[var(--a3-soft)] hover:border-[var(--a3-ink)] hover:text-[var(--a3-ink)]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-medium text-[var(--a3-mute)]"
                    >
                      {CONTACT_CONTENT.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      disabled={isSubmitting}
                      rows={3}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder={CONTACT_CONTENT.messagePlaceholder}
                      className="resize-none border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-0 py-3 text-base leading-[1.6] text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/60 focus:border-[var(--a3-ink)] focus:outline-none disabled:opacity-55"
                    />
                  </div>

                  {errorText ? (
                    <p role="alert" className="m-0 text-xs text-[var(--a3-ink)]">
                      {errorText}
                    </p>
                  ) : null}

                  <div>
                    <MagneticButton strength={0.2}>
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[var(--a3-ink)] py-2.5 pl-6 pr-2.5 text-sm font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-88 disabled:opacity-50"
                      >
                        <span>
                          {status === "submitting"
                            ? CONTACT_CONTENT.sendingLabel
                            : CONTACT_CONTENT.submitLabel}
                        </span>
                        <span className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)]">
                          <ArrowRight aria-hidden="true" className="size-3.5" />
                        </span>
                      </button>
                    </MagneticButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
