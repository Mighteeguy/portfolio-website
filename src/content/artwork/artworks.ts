import type { Artwork } from "../types";

/**
 * Gallery skeletons only. Replace a placeholder object with real metadata and
 * image paths when an artwork is ready; do not remove `isPlaceholder` until all
 * displayed fields are factual and the image has been supplied by Bhaavin.
 */
const artworkPlaceholder = (slot: number): Artwork => ({
  id: `artwork-placeholder-${slot}`,
  slug: `artwork-placeholder-${slot}`,
  title: "TODO: Add artwork title",
  status: "todo",
  isPlaceholder: true,
  description: "TODO: Add a short factual description of this artwork.",
  altText: "TODO: Add useful alternative text after adding the artwork image.",
  sortOrder: slot,
  todo: [
    "TODO: Add the artwork year and medium.",
    "TODO: Add full-size and thumbnail image paths.",
    "TODO: Add the artwork aspect ratio.",
    "TODO: Add an external link only if one is available.",
  ],
});

export const artworks: Artwork[] = [
  artworkPlaceholder(1),
  artworkPlaceholder(2),
  artworkPlaceholder(3),
  artworkPlaceholder(4),
  artworkPlaceholder(5),
  artworkPlaceholder(6),
];

export default artworks;
