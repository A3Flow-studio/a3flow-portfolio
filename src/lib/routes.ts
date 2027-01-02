import {
  type A3Theme,
  SERVICES_CONTENT,
  type ServiceItem,
  WORKS_CONTENT,
  type WorkProject,
} from "../data/a3flowContent";

export type ResolvedRoute =
  | { kind: "home"; path: "/" }
  | { kind: "works"; path: "/works" }
  | { kind: "work-detail"; path: string; project: WorkProject }
  | { kind: "services"; path: "/services" }
  | { kind: "service-detail"; path: string; service: ServiceItem }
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

  if (
    normalized.startsWith("/services/") ||
    normalized.startsWith("/service/")
  ) {
    const slug = normalized.split("/")[2] ?? "";
    const service = SERVICES_CONTENT.items.find((item) => item.id === slug);
    if (service) {
      return {
        kind: "service-detail",
        path: `/services/${service.id}`,
        service,
      };
    }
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
    case "service-detail":
      return [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: route.service.title },
      ];
    case "about":
      return [{ label: "Home", href: "/" }, { label: "About" }];
    default:
      return [];
  }
}

export function getRouteDefaultTheme(route: ResolvedRoute): A3Theme {
  switch (route.kind) {
    case "about":
      return "dark";
    case "home":
    case "works":
    case "work-detail":
    case "services":
    case "service-detail":
    default:
      return "light";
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
    case "service-detail":
      return `A3Flow® | ${route.service.title}`;
    case "about":
      return "A3Flow® | About";
    default:
      return "A3Flow® | Creative Technology Studio";
  }
}
