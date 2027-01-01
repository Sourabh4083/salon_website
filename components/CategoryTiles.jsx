import Link from "next/link";
import Image from "next/image";

// One tile per category, using the newest product image in that category
// as its cover so tiles stay fresh without any extra admin work.
export default function CategoryTiles({ categories, products, active = "" }) {
  const cover = (c) =>
    products.find((p) => p.category?.toLowerCase() === c.toLowerCase() && p.image)?.image;
  const count = (c) =>
    products.filter((p) => p.category?.toLowerCase() === c.toLowerCase()).length;

  return (
    <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4">
      {categories.map((c) => {
        const img = cover(c);
        const isActive = active.toLowerCase() === c.toLowerCase();
        const n = count(c);
        return (
          <Link
            key={c}
            href={`/?category=${encodeURIComponent(c)}#products`}
            aria-current={isActive ? "true" : undefined}
            className="group"
          >
            {/* Hidden from screen readers: the name is read from the text below. */}
            <div aria-hidden="true" className="arch bg-tint px-[16%] pt-[26%]">
              <div className="relative aspect-square">
                {img && (
                  <Image
                    src={img}
                    alt={c}
                    fill
                    sizes="(max-width: 768px) 35vw, 200px"
                    className="cutout object-contain transition duration-500 group-hover:scale-[1.04]"
                  />
                )}
              </div>
            </div>
            <p className={`mt-3.5 text-lg font-extrabold leading-tight first-letter:uppercase group-hover:text-brand ${isActive ? "text-brand" : ""}`}>
              {c}
            </p>
            <p className="text-muted">
              {n} {n === 1 ? "product" : "products"}
            </p>
          </Link>
        );
      })}
    </div>
  );
}
