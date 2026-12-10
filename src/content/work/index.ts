import type { ComponentType } from "react";
import type { Project } from "@/data/projects";
import Eventora from "./eventora.mdx";
import LibraryKiosk from "./library-kiosk.mdx";
import QueueZero from "./queuezero.mdx";
import Zomato from "./zomato.mdx";

/** Maps each project slug to its case study body. */
export const caseStudies: Record<Project["slug"], ComponentType> = {
  "library-kiosk": LibraryKiosk,
  queuezero: QueueZero,
  zomato: Zomato,
  eventora: Eventora,
};
