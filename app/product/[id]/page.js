import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import ProductActions from "@/components/ProductActions";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import { formateCurrency } from "@/utils/formatCurrency";
import { getProductById, getRelatedProducts } from "@/lib/products";
import JsonLd from "@/components/JsonLd";
import { breadcrumbData, productData } from "@/lib/structuredData";
import { site, gstPercent, whatsappLink } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return { title: "Product not found" };
  return {
    title: product.title,
    description: product.description || `${product.title} from ${site.shortName}.`,
    alternates: { canonical: `/product/${product._id}` },
    // Setting openGraph here replaces the layout's, so repeat its basics.
    openGraph: {
      siteName: site.name,
      type: "website",
      images: [product.image ? { url: product.image, alt: product.title } : { url: "/images/logo.png", alt: site.name }],
    },
  };
}

export default async function ProductDetail({ params }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 4);
  const hasMrp = product.mrp > product.price;
  const off = hasMrp ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

  const specs = [
    ["Brand", product.brand],
    ["Size", product.size],
    ["Suitable for", product.suitableFor === "Both" ? "Human hair and synthetic wigs" : product.suitableFor && `${product.suitableFor} wigs`],
    ["Colour", product.color],
    ["Category", product.category],
  ].filter(([, value]) => value);

  const notes = [
    `Free delivery on orders over ${formateCurrency(site.shipping.freeAt)}`,
    site.deliveryText,
    site.returnsText,
    "Secure payment by UPI, card or netbanking through Razorpay",
  ].filter(Boolean);

  const enquiryHref = whatsappLink(
    `Hello ${site.wordmark}, I am interested in "${product.title}" (${site.url}/product/${product._id}).`
  );

  return (
    <main className="container-x pb-28 pt-6 md:pb-[72px]">
      <JsonLd data={productData(product)} />
      <JsonLd data={breadcrumbData(product)} />
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[15px] text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        {product.category ? (
          <>
            <Link href={`/?category=${encodeURIComponent(product.category)}#products`} className="hover:text-ink">
              {product.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
          </>
        ) : null}
        <span className="truncate text-ink">{product.title}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} title={product.title} soldOut={product.stock <= 0} />

        {/* Info */}
        <div>
          {product.brand && <p className="mb-2.5 font-bold text-brand">{product.brand}</p>}
          <h1 className="h-page">{product.title}</h1>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <p className="display text-[40px] leading-tight">{formateCurrency(product.price)}</p>
            {hasMrp && (
              <>
                <p className="text-lg text-muted line-through">{formateCurrency(product.mrp)}</p>
                <span className="pill bg-tint text-brand">
                  Save {formateCurrency(product.mrp - product.price)} ({off}% off)
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-muted">Includes {gstPercent}% GST</p>

          {product.description && (
            <p className="mt-6 whitespace-pre-line max-w-[540px]">
              {product.description}
            </p>
          )}

          <div className="mt-8">
            <ProductActions product={product} enquiryHref={enquiryHref} />
          </div>

          {specs.length > 0 && (
            <section className="mt-10">
              <h2 className="text-[22px]">Details</h2>
              <dl className="mt-3 divide-y divide-line border-b border-line">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 py-3">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <ul className="mt-8 list-disc space-y-2 pl-5 text-slate-700 marker:text-brand">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="h-section">You may also like</h2>
            <Link href="/#products" className="link">
              View all
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
