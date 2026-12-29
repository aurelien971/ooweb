import type { Metadata } from "next";
import { shared } from "./site";

// The picture and words shown when a comparison or a guide is shared (made by scripts/share-pictures.py). Next replaces
// the whole of openGraph when a page sets it, so the site's own part is put back here.
export const sharing = (picture: string, title: string): Metadata["openGraph"] => ({
  ...shared.openGraph,
  images: [{ url: `/daytone/share/${picture}.png`, width: 1200, height: 630, alt: title }],
});
