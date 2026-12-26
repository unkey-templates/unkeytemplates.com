import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('/src/assets/screenshots/*.png', {
  eager: true,
  import: 'default',
});

export function screenshot(slug: string): ImageMetadata {
  const path = `/src/assets/screenshots/${slug}.png`;
  const image = files[path];
  if (!image) throw new Error(`Template "${slug}" has no screenshot. Add ${path}.`);
  return image;
}
