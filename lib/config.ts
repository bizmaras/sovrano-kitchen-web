function readFlag(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value.trim() === "") return fallback;
  return !["false", "0", "off", "no"].includes(value.trim().toLowerCase());
}

/**
 * Master switch for the pre-launch experience.
 * Defaults to `true`; set `NEXT_PUBLIC_COMING_SOON=false` at build time to
 * render the full site instead. Inlined at build, so a rebuild is required.
 */
export const COMING_SOON_MODE = readFlag(
  process.env.NEXT_PUBLIC_COMING_SOON,
  true,
);

export const site = {
  name: "Sovrano Kitchen",
  title: "Sovrano Kitchen | Soft Opening Coming Soon — Newark, DE",
  description:
    "Sovrano Kitchen in Newark, Delaware is undergoing an exciting rebranding. Gourmet kitchen, pizza, breakfast and pro catering — soft opening coming soon.",
  location: "Newark, Delaware",
  handle: "@sovranokitchen",
  social: {
    instagram: "https://instagram.com/sovranokitchenofficial",
    facebook: "https://facebook.com/sovranokitchen",
  },
} as const;
