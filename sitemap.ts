import { tours } from "@/data/tours";
import { SITE_URL } from "@/data/site";
export default function sitemap() {
  return ["", "/dat-tour", ...tours.map((t) => `/tours/${t.slug}`)].map((p) => ({ url: SITE_URL + p }));
}
