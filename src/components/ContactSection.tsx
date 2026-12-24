import { ArrowRight, ArrowUpRight } from "lucide-react";
import { type FormEvent, useState } from "react";
import type { ContactContent, ContactSubmission } from "../data/strataContent";
import {
  BODY_TEXT,
  BTN_PRIMARY,
  CONTAINER_X,
  EASE_OUT_EXPO,
  FOCUS_RING,
  MUTED_TEXT,
  SECTION_HEADING,
} from "../styles/strataTokens";

interface ContactSectionProps {
  contact: ContactContent;
  onSubmit?: (submission: ContactSubmission) => Promise<void> | void;
}

export function ContactSection({ contact, onSubmit }: ContactSectionProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const submission: ContactSubmission = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    if (!onSubmit) {
      const subject = encodeURIComponent(`New project from ${submission.name}`);
      const body = encodeURIComponent(
        `${submission.message}\n\n${submission.name}\n${submission.email}`,
      );
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      await onSubmit(submission);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "mt-2 block w-full rounded-xl border border-solid border-[color:var(--st-line)] bg-[color:var(--st-raised)] px-4 py-3 text-base font-light text-[color:var(--st-ink)] transition-colors duration-200 hover:border-[color:var(--st-mute)] focus:border-[color:var(--st-ink)] focus:outline-none";

  return (
    <section
      id="contact"
      aria-labelledby="strata-contact-title"
      className={`scroll-mt-16 py-24 sm:py-32 lg:py-40 ${CONTAINER_X}`}
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className={`m-0 ${MUTED_TEXT}`}>{contact.label}</p>
          <h2
            id="strata-contact-title"
            className={`m-0 mt-3 max-w-[14ch] ${SECTION_HEADING}`}
          >
            {contact.title}
          </h2>
          <p className={`m-0 mt-5 max-w-[42ch] ${BODY_TEXT}`}>
            {contact.description}
          </p>

          <a
            href={`mailto:${contact.email}`}
            className={`group mt-8 inline-flex items-center gap-2 rounded-sm text-lg font-light text-[color:var(--st-ink)] sm:text-xl ${FOCUS_RING}`}
          >
            {contact.email}
            <ArrowUpRight
              aria-hidden="true"
              className={`size-5 transition-transform duration-200 ${EASE_OUT_EXPO} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
            />
          </a>

          <ul className="m-0 mt-6 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
            {contact.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`rounded-sm text-sm font-light text-[color:var(--st-mute)] transition-colors duration-200 hover:text-[color:var(--st-ink)] ${FOCUS_RING}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="strata-name" className={MUTED_TEXT}>
                {contact.nameLabel}
              </label>
              <input
                id="strata-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="strata-email" className={MUTED_TEXT}>
                {contact.emailLabel}
              </label>
              <input
                id="strata-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="strata-message" className={MUTED_TEXT}>
              {contact.messageLabel}
            </label>
            <textarea
              id="strata-message"
              name="message"
              required
              rows={5}
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className={`${BTN_PRIMARY} disabled:cursor-wait disabled:opacity-60`}
            >
              {status === "sending" ? contact.sendingLabel : contact.submitLabel}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </button>

            <p role="status" className={`m-0 ${MUTED_TEXT}`}>
              {status === "sent" && contact.successMessage}
              {status === "error" && contact.errorMessage}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
