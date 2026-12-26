import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { type FormEvent, useState } from "react";
import {
  CONTACT_CONTENT,
  type ContactSubmission,
} from "../data/a3flowContent";
import { Reveal } from "./Reveal";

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
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorText("Please fill in your name, email, and project overview.");
      return;
    }

    setStatus("submitting");
    setErrorText(null);
    try {
      if (onSubmit) {
        await onSubmit({ name, email, scope, message });
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 450));
      }
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorText(CONTACT_CONTENT.errorMessage);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-12 border-t border-[var(--a3-line)] pt-14 lg:gap-16">
        <Reveal className="flex flex-col gap-4">
          <h2
            id="contact-heading"
            className="m-0 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.04em] text-[var(--a3-ink)]"
          >
            Have an idea?
            <br />
            <span className="font-light text-[var(--a3-mute)]">
              Let’s move it.
            </span>
          </h2>
          <p className="m-0 max-w-xl text-base leading-[1.65] text-[var(--a3-soft)]">
            {CONTACT_CONTENT.description}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-x-12">
          {/* Left: Availability Horizon & Direct Channels */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            {/* Halden-inspired 6-Month Availability Horizon */}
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
                {HORIZON_MONTHS.map((m) => (
                  <li key={m.label} className="flex flex-col gap-2">
                    <div
                      aria-hidden="true"
                      className="relative flex h-20 items-end overflow-hidden rounded-xl border border-[var(--a3-line)] bg-[var(--a3-surface)] p-1"
                    >
                      <div
                        style={{ height: `${Math.round(m.fill * 100)}%` }}
                        className={`w-full rounded-lg transition-all ${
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
            <div className="flex flex-col gap-5 border-t border-[var(--a3-line)] pt-7">
              <div className="flex flex-wrap items-center gap-3">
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
            {status === "success" ? (
              <div className="flex flex-col items-start gap-4 rounded-2xl border border-[var(--a3-line)] bg-[var(--a3-surface)] p-8">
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
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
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
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={CONTACT_CONTENT.namePlaceholder}
                    className="border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-0 py-3 text-base text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/60 focus:border-[var(--a3-ink)] focus:outline-none"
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
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={CONTACT_CONTENT.emailPlaceholder}
                    className="border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-0 py-3 text-base text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/60 focus:border-[var(--a3-ink)] focus:outline-none"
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
                          onClick={() => setScope(option)}
                          aria-pressed={active}
                          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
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
                    rows={3}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder={CONTACT_CONTENT.messagePlaceholder}
                    className="resize-none border-0 border-b border-[var(--a3-line-strong)] bg-transparent px-0 py-3 text-base leading-[1.6] text-[var(--a3-ink)] placeholder:text-[var(--a3-mute)]/60 focus:border-[var(--a3-ink)] focus:outline-none"
                  />
                </div>

                {errorText ? (
                  <p role="alert" className="m-0 text-xs text-[var(--a3-ink)]">
                    {errorText}
                  </p>
                ) : null}

                <div>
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
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
