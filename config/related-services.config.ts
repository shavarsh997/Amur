import type { ServiceSlug } from "@/config/services.config";

/** Adjacent project stages, not an all-to-all list of search terms. */
export const relatedBaseServices: Record<ServiceSlug, readonly ServiceSlug[]> =
  {
    renovation: ["interior-design", "facade-and-roofing"],
    "house-construction": [
      "design",
      "monolithic-work",
      "facade-and-roofing",
      "landscaping-and-paving",
    ],
    "interior-design": ["renovation", "commercial-construction"],
    "commercial-construction": [
      "design",
      "interior-design",
      "monolithic-work",
      "landscaping-and-paving",
    ],
    design: ["house-construction", "monolithic-work", "interior-design"],
    "monolithic-work": ["design", "house-construction", "facade-and-roofing"],
    "facade-and-roofing": ["renovation", "house-construction"],
    "landscaping-and-paving": [
      "house-construction",
      "commercial-construction",
    ],
  };
