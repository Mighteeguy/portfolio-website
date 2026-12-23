import { defineCollection } from "astro:content";
import { artworks as artworkEntries } from "./content/artwork/artworks";
import { projects as projectEntries } from "./content/projects/projects";
import { publications as publicationEntries } from "./content/publications/publications";
import { videos as videoEntries } from "./content/videos/videos";

/**
 * Small inline loaders keep the content authored as friendly, typed TypeScript
 * modules while registering each directory with Astro's Content Layer API.
 */
const projects = defineCollection({
  loader: async () =>
    projectEntries.map((entry) => ({ id: entry.slug, ...entry })),
});

const publications = defineCollection({
  loader: async () => publicationEntries,
});

const videos = defineCollection({
  loader: async () => videoEntries,
});

const artwork = defineCollection({
  loader: async () => artworkEntries,
});

export const collections = { projects, publications, videos, artwork };
