import Image from "next/image";
import Link from "next/link";
import { wigRanges } from "@/lib/wigs";

// Two large tiles, women's and men's, each linking to its own page.
export default function WigRanges() {
  return (
    <div className="mt-8 grid gap-x-5 gap-y-9 md:grid-cols-2">
      {wigRanges.map((range) => {
        const photo = range.photos[0];
        return (
          <Link key={range.id} href={range.href} className="group">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-tint">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 590px"
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                style={{ objectPosition: "50% 35%" }}
              />
            </div>
            <h3 className="mt-4 text-2xl group-hover:text-brand">{range.name}</h3>
            <p className="mt-1 text-lg text-slate-700">{range.priceSummary}</p>
          </Link>
        );
      })}
    </div>
  );
}
