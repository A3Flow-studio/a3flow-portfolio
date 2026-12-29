import type { MouseEvent } from "react";
import type { BreadcrumbItem } from "../../lib/routes";

interface PageBreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  className?: string;
}

export function PageBreadcrumb({
  items,
  onNavigate,
  className = "",
}: PageBreadcrumbProps) {
  if (items.length === 0) return null;

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <nav aria-label="Breadcrumb" className={`mb-8 sm:mb-10 ${className}`}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-xs tracking-[0.01em]">
        {items.map((crumb, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li
              key={`${crumb.label}-${idx}`}
              className="flex items-center gap-2"
            >
              {idx > 0 ? (
                <span
                  aria-hidden="true"
                  className="select-none text-[var(--a3-mute)]/55"
                >
                  /
                </span>
              ) : null}
              {crumb.href && !isLast ? (
                <a
                  href={crumb.href}
                  onClick={(event) => handleLink(event, crumb.href!)}
                  className="text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
                >
                  {crumb.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="font-medium text-[var(--a3-ink)]"
                >
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
