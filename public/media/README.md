# Portfolio media

Place new public images and videos in this folder. Files in `public/media` are served from `/media`.

- `agriculture/` contains the existing optimized research videos and poster images.
- Add artwork under `artwork/` and register it in `src/content/artwork/artworks.ts`. Set its status to `published`, remove `isPlaceholder`, and supply `fullImage` or `thumbnail` with a `src` and descriptive `alt`.
- Project carousel media is configured in `src/components/ProjectCarousel.astro`. Add poster and video filenames there when new project media is ready.

Prefer WebP for photos and MP4 for video previews. Keep original high-resolution files separately if needed.
