import { useEffect } from "react";
import { useLocation } from "react-router";

export const SITE_URL = "https://saanjhwellness.in";
const SITE_NAME = "Saanjh Wellness";
const DEFAULT_DESCRIPTION =
  "Saanjh is an inclusive, intersectional mental health space in India offering individual therapy, group sessions and workplace wellbeing workshops.";

type PageMeta = {
  title?: string;
  description?: string;
  image?: string;
  /** Keeps the page out of search results, for example a page that does not exist */
  noIndex?: boolean;
};

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/** Sets the title, description, share tags and canonical address of a page. */
export default function usePageMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  image = `${SITE_URL}/saanjh-share.jpg`,
  noIndex = false,
}: PageMeta) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    const url = SITE_URL + (pathname.replace(/\/+$/, "") || "/");

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("name", "robots", noIndex ? "noindex" : "index, follow");
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", image);
    setMeta("property", "og:url", url);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, image, noIndex, pathname]);
}
