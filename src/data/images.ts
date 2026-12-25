import manifest from "./image-manifest.json";

export type ImageName = keyof typeof manifest;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });

/** Full photo, its size, and the lighter phone version when there is one. */
export function imageFiles(name: ImageName) {
  return {
    ...manifest[name],
    src: files[`../assets/img/${name}.webp`],
    phone: files[`../assets/img/${name}-phone.webp`] as string | undefined,
  };
}
