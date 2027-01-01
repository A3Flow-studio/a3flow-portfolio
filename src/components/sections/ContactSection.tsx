import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  type FormEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  CONTACT_CONTENT,
  type ContactPrefill,
  type ContactSubmission,
} from "../../data/a3flowContent";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

interface ContactSectionProps {
  onSubmit?: (submission: ContactSubmission) => Promise<void> | void;
  prefill?: ContactPrefill | null;
}

const CONTACT_PILLARS = [
  "Product & Web",
  "Systems & AI",
  "Interactive Tech",
] as const;

const ENGAGEMENT_PATHS = ["Direct Studio", "Fiverr Escrow"] as const;

const TIMELINE_OPTIONS = [
  "2 to 4 weeks",
  "1 to 2 months",
  "Flexible",
] as const;

type ContactField = "name" | "email" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatStudioTime(): string {
  try {
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
    return `${formatted} WIB`;
  } catch {
    return "WIB";
  }
}

function useStudioClock(): string {
  const [time, setTime] = useState<string>(() => formatStudioTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(formatStudioTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

function useCopyEmail(email: string) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2200);
    } catch {
      setCopied(false);
    }
  }, [email]);

  return { copied, copyEmail };
}

function validateContactField(
  field: ContactField,
  value: string
): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    return trimmed ? undefined : "Enter your name so we know who to reply to.";
  }
  if (field === "email") {
    if (!trimmed) {
      return "Enter your email address so we can reply.";
    }
    return EMAIL_PATTERN.test(trimmed)
      ? undefined
      : "Enter a valid email address, such as name@company.com.";
  }
  return trimmed
    ? undefined
    : "Add a short summary of your goals, scope, or timeline.";
}

export function ContactSection({ onSubmit, prefill }: ContactSectionProps) {
  const studioTime = useStudioClock();
  const { copied, copyEmail } = useCopyEmail(CONTACT_CONTENT.email);

  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    "Product & Web",
  ]);
  const [engagement, setEngagement] = useState<string>(ENGAGEMENT_PATHS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") {
      successHeadingRef.current?.focus();
    }
  }, [status]);

  useEffect(() => {
    if (!prefill) return;
    const validScopes = prefill.scopes.filter((scope) =>
      (CONTACT_PILLARS as readonly string[]).includes(scope)
    );
    if (validScopes.length > 0) {
      setSelectedScopes(validScopes);
    }
    setEngagement(prefill.engagement);
    setTimeline(prefill.timeline);
    if (prefill.note) {
      setMessage((prev) => (prev.trim() === "" ? prefill.note ?? "" : prev));
    }
    if (status === "success") {
      setStatus("idle");
      setSubmitError(null);
    }
    // Intentionally keyed to prefill nonce so repeating carry triggers fresh sync
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.nonce]);

  const toggleScope = useCallback((pillar: string) => {
    setSelectedScopes((prev) => {
      if (prev.includes(pillar)) {
        return prev.length > 1 ? prev.filter((item) => item !== pillar) : prev;
      }
      return [...prev, pillar];
    });
  }, []);

  const getValue = useCallback(
    (field: ContactField) => {
      if (field === "name") return name;
      if (field === "email") return email;
      return message;
    },
    [name, email, message]
  );

  const handleChange = useCallback(
    (field: ContactField, value: string) => {
      if (field === "name") setName(value);
      else if (field === "email") setEmail(value);
      else setMessage(value);

      setErrors((prev) => {
        if (!prev[field]) return prev;
        const nextErr = validateContactField(field, value);
        if (nextErr === prev[field]) return prev;
        const copy = { ...prev };
        if (nextErr) copy[field] = nextErr;
        else delete copy[field];
        return copy;
      });

      if (status === "error") {
        setSubmitError(null);
        setStatus("idle");
      }
    },
    [status]
  );

  const handleBlur = useCallback(
    (field: ContactField) => {
      const value = getValue(field);
      if (!value.trim() && !errors[field]) {
        return;
      }
      const nextErr = validateContactField(field, value);
      setErrors((prev) => {
        const copy = { ...prev };
        if (nextErr) copy[field] = nextErr;
        else delete copy[field];
        return copy;
      });
    },
    [errors, getValue]
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const nextErrors: ContactErrors = {};
      const nameErr = validateContactField("name", name);
      const emailErr = validateContactField("email", email);
      const messageErr = validateContactField("message", message);
      if (nameErr) nextErrors.name = nameErr;
      if (emailErr) nextErrors.email = emailErr;
      if (messageErr) nextErrors.message = messageErr;

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        setSubmitError(null);
        if (nextErrors.name) nameRef.current?.focus();
        else if (nextErrors.email) emailRef.current?.focus();
        else if (nextErrors.message) messageRef.current?.focus();
        return;
      }

      if (!onSubmit) {
        setStatus("error");
        setSubmitError(
          `Direct submission is not connected yet. Copy ${CONTACT_CONTENT.email} or open our Fiverr profile to start immediately.`
        );
        return;
      }

      setStatus("submitting");
      setSubmitError(null);
      try {
        await onSubmit({
          name: name.trim(),
          email: email.trim(),
          scope: `${selectedScopes.join(", ")} | ${engagement} | ${timeline}`,
          message: message.trim(),
        });
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setErrors({});
      } catch {
        setStatus("error");
        setSubmitError(
          "Something interrupted the submission. Your details are still saved below. Try again, or reach us by email or Fiverr."
        );
      }
    },
    [email, engagement, message, name, onSubmit, selectedScopes, timeline]
  );

  const resetStatus = useCallback(() => {
    setStatus("idle");
    setSubmitError(null);
  }, []);

  const isSubmitting = status === "submitting";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--a3-line)] bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-4xl">
        {/* Centered Quiet Header */}
        <div className="text-center">
          <h2
            id="contact-heading"
            className="m-0 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-medium leading-[0.96] tracking-[-0.036em] text-[var(--a3-ink)]"
          >
            Begin a Project
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[0.9375rem] leading-[1.6] text-[var(--a3-soft)]">
            Three founders. Direct reply under 24 hours.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="statement-success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: STUDIO_EASE }}
              className="mt-16 border-y border-[var(--a3-line-strong)] py-14 text-center"
            >
              <span className="mx-auto mb-5 inline-flex size-10 items-center justify-center bg-[var(--a3-ink)] text-[var(--a3-on-ink)]">
                <Check aria-hidden="true" className="size-5" />
              </span>
              <h3
                ref={successHeadingRef}
                tabIndex={-1}
                className="m-0 font-display text-2xl font-medium tracking-[-0.02em] text-[var(--a3-ink)] focus:outline-none"
              >
                Note sent.
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-[1.65] text-[var(--a3-soft)]">
                One of our three founders will respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={resetStatus}
                className="mt-6 min-h-[44px] cursor-pointer border border-[var(--a3-line-strong)] bg-transparent px-6 text-xs font-medium text-[var(--a3-ink)] transition-colors hover:bg-[var(--a3-ink)] hover:text-[var(--a3-on-ink)]"
              >
                Send another note
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="statement-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              noValidate
              onSubmit={handleSubmit}
              className="mt-14 sm:mt-16"
            >
              {/* Conversational Monograph Statement */}
              <div className="font-display text-[clamp(1.25rem,2.45vw,2rem)] font-light leading-[2] tracking-[-0.02em] text-[var(--a3-ink)]">
                <span>Hello A3Flow, my name is </span>

                <span className="inline-flex w-full max-w-[14rem] flex-col align-top sm:w-52">
                  <input
                    ref={nameRef}
                    id="statement-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    disabled={isSubmitting}
                    value={name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "statement-name-error" : undefined
                    }
                    placeholder="Jane Doe"
                    className="min-h-[44px] w-full border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-1 pb-0.5 text-center font-display text-[1em] font-normal text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/55 focus:border-[var(--a3-ink)] focus:outline-none disabled:opacity-50"
                  />
                  <label
                    htmlFor="statement-name"
                    className="mt-1 text-center font-sans text-xs font-normal tracking-normal text-[var(--a3-mute)]"
                  >
                    Name *
                  </label>
                </span>

                <span>. I am looking to build </span>

                <span className="inline-flex flex-wrap items-center gap-1.5 align-baseline">
                  {CONTACT_PILLARS.map((pillar) => {
                    const active = selectedScopes.includes(pillar);
                    return (
                      <button
                        key={pillar}
                        type="button"
                        disabled={isSubmitting}
                        aria-pressed={active}
                        onClick={() => toggleScope(pillar)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center border px-3 font-sans text-sm font-medium transition-colors disabled:opacity-50 ${
                          active
                            ? "border-[var(--a3-ink)] bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                            : "border-[var(--a3-line-strong)] bg-transparent text-[var(--a3-ink)] hover:border-[var(--a3-ink)]"
                        }`}
                      >
                        {pillar}
                      </button>
                    );
                  })}
                </span>

                <span> via </span>

                <span className="inline-flex flex-wrap items-center gap-1.5 align-baseline">
                  {ENGAGEMENT_PATHS.map((path) => {
                    const active = engagement === path;
                    return (
                      <button
                        key={path}
                        type="button"
                        disabled={isSubmitting}
                        aria-pressed={active}
                        onClick={() => setEngagement(path)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center border-0 border-b px-1 font-display text-[0.95em] transition-colors disabled:opacity-50 ${
                          active
                            ? "border-[var(--a3-ink)] font-medium text-[var(--a3-ink)]"
                            : "border-[var(--a3-line)] font-light text-[var(--a3-mute)] hover:border-[var(--a3-ink)] hover:text-[var(--a3-ink)]"
                        } bg-transparent`}
                      >
                        {path}
                      </button>
                    );
                  })}
                </span>

                <span> on a </span>

                <span className="inline-flex flex-wrap items-center gap-1.5 align-baseline">
                  {TIMELINE_OPTIONS.map((option) => {
                    const active = timeline === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={isSubmitting}
                        aria-pressed={active}
                        onClick={() => setTimeline(option)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center border-0 border-b px-1 font-display text-[0.95em] transition-colors disabled:opacity-50 ${
                          active
                            ? "border-[var(--a3-ink)] font-medium text-[var(--a3-ink)]"
                            : "border-[var(--a3-line)] font-light text-[var(--a3-mute)] hover:border-[var(--a3-ink)] hover:text-[var(--a3-ink)]"
                        } bg-transparent`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </span>

                <span> schedule. Reach me at </span>

                <span className="inline-flex w-full max-w-[18rem] flex-col align-top sm:w-64">
                  <input
                    ref={emailRef}
                    id="statement-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={isSubmitting}
                    value={email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "statement-email-error" : undefined
                    }
                    placeholder="jane@company.com"
                    className="min-h-[44px] w-full border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-1 pb-0.5 text-center font-display text-[0.92em] font-normal text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/55 focus:border-[var(--a3-ink)] focus:outline-none disabled:opacity-50"
                  />
                  <label
                    htmlFor="statement-email"
                    className="mt-1 text-center font-sans text-xs font-normal tracking-normal text-[var(--a3-mute)]"
                  >
                    Email *
                  </label>
                </span>

                <span>.</span>
              </div>

              {/* Inline Errors for Statement Fields */}
              {errors.name || errors.email ? (
                <div className="mt-4 flex flex-col gap-1 text-xs text-[var(--a3-ink)]">
                  {errors.name ? (
                    <p id="statement-name-error" role="alert" className="m-0">
                      {errors.name}
                    </p>
                  ) : null}
                  {errors.email ? (
                    <p id="statement-email-error" role="alert" className="m-0">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {/* Project Notes Divider & Textarea */}
              <div className="mt-10 border-t border-[var(--a3-line)] pt-8">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="statement-message"
                    className="text-xs font-medium text-[var(--a3-soft)]"
                  >
                    Project notes *
                  </label>
                  <textarea
                    ref={messageRef}
                    id="statement-message"
                    name="message"
                    required
                    disabled={isSubmitting}
                    rows={3}
                    value={message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "statement-message-error" : undefined
                    }
                    placeholder="Share context, references, or what success looks like for this build."
                    className="min-h-[96px] resize-y border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-0 py-2.5 text-base leading-[1.6] text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/60 focus:border-[var(--a3-ink)] focus:outline-none disabled:opacity-50"
                  />
                  {errors.message ? (
                    <p
                      id="statement-message-error"
                      role="alert"
                      className="m-0 text-xs text-[var(--a3-ink)]"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {submitError ? (
                  <p
                    role="alert"
                    className="m-0 mt-6 border border-[var(--a3-ink)] bg-[var(--a3-surface)] p-4 text-xs leading-[1.6] text-[var(--a3-ink)]"
                  >
                    {submitError}
                  </p>
                ) : null}

                <div className="mt-10 flex justify-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[50px] cursor-pointer items-center gap-3 bg-[var(--a3-ink)] px-9 text-sm font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span>{isSubmitting ? "Sending note..." : "Send Note"}</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Quiet 4-Column Bottom Directory */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-[var(--a3-line)] pt-8 text-xs sm:grid-cols-4">
          <div className="flex flex-col gap-2">
            <span className="text-[var(--a3-mute)]">Email</span>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-left font-medium text-[var(--a3-ink)] transition-opacity hover:opacity-70"
            >
              {copied ? (
                <Check aria-hidden="true" className="size-3.5" />
              ) : (
                <Copy aria-hidden="true" className="size-3.5" />
              )}
              <span>{copied ? "Copied" : CONTACT_CONTENT.email}</span>
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[var(--a3-mute)]">Escrow</span>
            <a
              href={CONTACT_CONTENT.fiverrUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] w-fit items-center gap-1 font-medium text-[var(--a3-ink)] transition-opacity hover:opacity-70"
            >
              <span>Fiverr Studio</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[var(--a3-mute)]">Studio time</span>
            <span className="inline-flex min-h-[44px] items-center font-medium text-[var(--a3-ink)] tabular-nums">
              {studioTime}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[var(--a3-mute)]">Channels</span>
            <div className="flex flex-wrap items-center gap-4">
              {CONTACT_CONTENT.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--a3-ink)] transition-opacity hover:opacity-70"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        {/* Bottom Live Region for Screen-Reader Confirmations */}
        <div role="status" aria-live="polite" className="sr-only">
          {status === "success"
            ? "Note sent. One of our three founders will respond within 24 hours."
            : copied
              ? "Email address copied to clipboard."
              : ""}
        </div>
      </div>
    </section>
  );
}
