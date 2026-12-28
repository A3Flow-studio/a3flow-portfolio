import { WORKS_CONTENT, type WorkProject } from "../data/a3flowContent";

export type ResolvedRoute =
  | { kind: "home"; path: "/" }
  | { kind: "works"; path: "/works" }
  | { kind: "work-detail"; path: string; project: WorkProject }
  | { kind: "services"; path: "/services" }
  | { kind: "about"; path: "/about" };

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function resolveRoute(pathname: string): ResolvedRoute {
  const normalized = pathname.toLowerCase().replace(/\/+$/, "") || "/";

  if (normalized === "/works" || normalized === "/work") {
    return { kind: "works", path: "/works" };
  }

  if (normalized.startsWith("/works/") || normalized.startsWith("/work/")) {
    const slug = normalized.split("/")[2] ?? "";
    const project = WORKS_CONTENT.projects.find((item) => item.id === slug);
    if (project) {
      return { kind: "work-detail", path: `/works/${project.id}`, project };
    }
    return { kind: "works", path: "/works" };
  }

  if (normalized === "/services" || normalized === "/service") {
    return { kind: "services", path: "/services" };
  }

  if (normalized === "/about") {
    return { kind: "about", path: "/about" };
  }

  return { kind: "home", path: "/" };
}

export function getBreadcrumbs(route: ResolvedRoute): BreadcrumbItem[] {
  switch (route.kind) {
    case "works":
      return [{ label: "Home", href: "/" }, { label: "Works" }];
    case "work-detail":
      return [
        { label: "Home", href: "/" },
        { label: "Works", href: "/works" },
        { label: route.project.name },
      ];
    case "services":
      return [{ label: "Home", href: "/" }, { label: "Services" }];
    case "about":
      return [{ label: "Home", href: "/" }, { label: "About" }];
    default:
      return [];
  }
}

export function getPageTitle(route: ResolvedRoute): string {
  switch (route.kind) {
    case "works":
      return "A3Flow® | Works";
    case "work-detail":
      return `A3Flow® | ${route.project.name}`;
    case "services":
      return "A3Flow® | Services";
    case "about":
      return "A3Flow® | About";
    default:
      return "A3Flow® | Creative Technology Studio";
  }
}
