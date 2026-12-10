export interface ClientBrand {
  name: string;
  logoSrc: string;
  brandColor: string;
  website?: string;
}

export const clientBrands: readonly ClientBrand[] = [
  {
    name: "Profilease",
    logoSrc: "/brands/profilease.svg",
    brandColor: "#4338ca",
    website: "https://profilease.byfaraaz.com"
  },
  {
    name: "Managease",
    logoSrc: "/brands/managease.svg",
    brandColor: "#0f766e",
    website: "https://managease.byfaraaz.com"
  },
  {
    name: "Billease",
    logoSrc: "/brands/billease.svg",
    brandColor: "#047857",
    website: "https://billease.byfaraaz.com"
  },
  {
    name: "MockEase",
    logoSrc: "/brands/mockease.svg",
    brandColor: "#6d28d9",
    website: "https://mockease.byfaraaz.com"
  },
  {
    name: "Notease",
    logoSrc: "/brands/notease.svg",
    brandColor: "#be123c",
    website: "https://notease.byfaraaz.com"
  },
  {
    name: "AuthForest",
    logoSrc: "/brands/authforest.svg",
    brandColor: "#0369a1",
    website: "https://authforest.byfaraaz.com"
  },
  {
    name: "EdAI",
    logoSrc: "/brands/edai.svg",
    brandColor: "#2d5a47",
    website: "https://edai.byfaraaz.com"
  }
];
