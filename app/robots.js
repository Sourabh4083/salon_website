import { site } from "@/lib/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Private or per-customer pages with nothing for a search result.
      disallow: [
        "/admin",
        "/api/",
        "/cart",
        "/change-password",
        "/checkout",
        "/my-orders",
        "/order-success",
        "/orders",
        "/profile",
      ],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
