import rss from "@astrojs/rss";
import { publications } from "../content/publications/publications";

export function GET(context) {
  const items = [...publications]
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
    .map((publication) => ({
      title: publication.title,
      description:
        publication.citation ??
        `${publication.authors.join(", ")}. ${publication.venue ?? ""}`,
      pubDate: new Date(`${publication.year ?? 2020}-01-01T00:00:00Z`),
      link: publication.paperUrl ?? `/publications/#${publication.id}`,
    }));

  return rss({
    title: "Bhaavin Jogeshwar — Research output",
    description:
      "Publications and selected research output in robotics, multi-agent systems, and machine learning.",
    site: context.site,
    items,
    customData: "<language>en-us</language>",
  });
}
