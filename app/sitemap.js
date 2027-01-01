import { getCategories, getProducts } from "@/lib/products";
import { site, policies } from "@/lib/site";

// Built on request from the cached catalog, so new products appear by
// themselves and the build does not need the database.
export const dynamic = "force-dynamic";

export default async function sitemap() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const paths = [
    "/",
    "/wigs",
    "/wigs/women",
    "/wigs/men",
    "/salon",
    ...policies.map((p) => p.href),
    ...categories.map((c) => `/?category=${encodeURIComponent(c)}`),
    ...products.map((p) => `/product/${p._id}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
