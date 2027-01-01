import { formateCurrency } from "@/utils/formatCurrency";
import Link from "next/link";
import Image from "next/image";
import QuickAddButton from "@/components/QuickAddButton";

// Matches the grid in app/page.js: 2 / 3 / 4 columns.
const CARD_SIZES =
  "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 290px";

export default function ProductCard({ product, priority = false }) {
  const lowStock = product.stock > 0 && product.stock <= 5;
  const soldOut = product.stock <= 0;
  const hasMrp = product.mrp > product.price;
  // For example "Walker Tape, 1 roll"
  const attributes = [product.brand, product.size].filter(Boolean).join(", ");

  return (
    <article className="group flex h-full flex-col">
      {/* Square frame: bottles, tubes and packs sit well in it. */}
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-tint">
        <Link href={`/product/${product._id}`} prefetch className="absolute inset-0" tabIndex={-1} aria-hidden="true">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes={CARD_SIZES}
              priority={priority}
              className={`cutout object-cover transition duration-700 group-hover:scale-[1.03] ${soldOut ? "opacity-60 grayscale" : ""}`}
            />
          ) : (
            <span className="grid h-full place-items-center text-muted">No photo yet</span>
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1">
          {soldOut && <span className="pill bg-ink text-white">Sold out</span>}
          {lowStock && <span className="pill bg-surface text-danger">Only {product.stock} left</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-3.5">
        <h3 className="text-base leading-snug sm:text-[17px]">
          <Link href={`/product/${product._id}`} className="line-clamp-3 hover:text-brand">
            {product.title}
          </Link>
        </h3>
        {attributes && <p className="mt-1 text-[15px] text-muted">{attributes}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="display text-[22px]">{formateCurrency(product.price)}</span>
            {hasMrp && <span className="text-sm text-muted line-through">{formateCurrency(product.mrp)}</span>}
          </p>
          <QuickAddButton product={product} />
        </div>
      </div>
    </article>
  );
}
