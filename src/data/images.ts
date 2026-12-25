import manifest from "./image-manifest.json";

export type ImageName = keyof typeof manifest;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });

/** Object-position for photos whose subject sits off centre, so no frame cuts it. */
const focus: Partial<Record<ImageName, string>> = {
  iced: "50% 78%",
  aeropress: "50% 40%",
  barista: "50% 10%",
  espresso: "50% 90%",
  "origin-hands": "50% 57%",
  "pour-over-kit": "50% 30%",
  chemex: "50% 60%",
};

/** Full photo, its size, and the lighter phone version when there is one. */
export function imageFiles(name: ImageName) {
  return {
    ...manifest[name],
    focus: focus[name],
    src: files[`../assets/img/${name}.webp`],
    phone: files[`../assets/img/${name}-phone.webp`] as string | undefined,
  };
}
