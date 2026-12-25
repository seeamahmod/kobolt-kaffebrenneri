import manifest from "./image-manifest.json";

export type ImageName = keyof typeof manifest;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });

/** Object-position for photos whose subject sits off centre, so no frame cuts it. */
const focus: Partial<Record<ImageName, string>> = {
  iced: "50% 78%",
  portafilters: "50% 40%",
  "v60-kit": "50% 25%",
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
