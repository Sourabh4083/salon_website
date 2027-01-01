import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink, phoneLink } from "@/lib/site";
import { salonMenu } from "@/lib/salonMenu";
import { formateCurrency } from "@/utils/formatCurrency";
import HeroBand from "@/components/HeroBand";
import FactStrip from "@/components/FactStrip";
import SalonMenu from "@/components/SalonMenu";
import ShopGallery from "@/components/ShopGallery";
import Reveal from "@/components/Reveal";

export const metadata = {
  alternates: { canonical: "/salon" },
  title: "Unisex salon in Raipur: services and prices",
  description: `Haircuts, colour, facials, waxing, nails and wig services with prices at ${site.name}, Raipur.`,
};

// Looked up in the price list, so the strip can never disagree with it.
const priceOf = (group, name) => {
  const item = salonMenu
    .flatMap((s) => s.groups)
    .find((g) => g.group === group)
    ?.items.find((i) => i.name === name);
  return item?.price != null ? formateCurrency(item.price) : null;
};

const HIGHLIGHTS = [
  { title: priceOf("Men's haircut and beard", "Haircut"), text: "Men's haircut" },
  { title: priceOf("Haircut", "Basic haircut"), text: "Basic haircut" },
  { title: priceOf("Threading", "Eyebrows"), text: "Eyebrow threading" },
  { title: priceOf("Wigs and hair patches", "Wig servicing"), text: "Wig servicing" },
].filter((h) => h.title);

export default function SalonPage() {
  const tel = phoneLink();
  const askWigs = whatsappLink(`Hello ${site.wordmark}, I would like to ask about wig services.`);
  const wigPrices = salonMenu
    .find((s) => s.id === "wigs")
    .groups.flatMap((g) => g.items.map((i) => i.price))
    .filter((p) => p != null);
  const wigServiceFrom = wigPrices.length > 0 ? Math.min(...wigPrices) : null;

  return (
    <main>
      <HeroBand
        title={<>Look good.<br />Know the price.</>}
        text="Haircuts, colour, facials, waxing, nails and wig services for men and women, on the first floor near Fafadih Chowk."
        photos={site.heroPhotos.salon}
      >
        <a href="#prices" className="btn-light">See all prices</a>
        {tel && <a href={tel} className="btn-light-outline">Call {site.phone}</a>}
      </HeroBand>
      <FactStrip items={HIGHLIGHTS} label="A few prices" big />

      <SalonMenu menu={salonMenu} />

      <section className="bg-tint">
        <div className="container-x grid items-end gap-x-16 md:grid-cols-[5fr_7fr]">
          <div className="arch relative mt-14 aspect-[1/0.95] w-full max-w-[500px]">
            <Image
              src="/images/brand-wall.jpg"
              alt="Long dark wig on display in front of the Blue Heaven logo wall"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover"
              style={{ objectPosition: "52% 50%" }}
            />
          </div>
          <div className="self-center py-14">
            <h2 className="h-section text-brand">Wear a wig or patch?</h2>
            <p className="mt-4 max-w-[480px] text-lg">
              We do wig servicing, consultation and fitting, hair patch fixing, and wig cutting and
              styling{wigServiceFrom != null && `, from ${formateCurrency(wigServiceFrom)}`}.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              {askWigs && (
                <a href={askWigs} target="_blank" rel="noopener noreferrer" className="btn-primary">Ask about wigs</a>
              )}
              <Link href="/wigs" className="link py-2">See wigs and prices</Link>
              <Link href="/#products" className="link py-2">Shop wig care</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid items-center gap-x-16 gap-y-10 py-16 sm:py-[72px] md:grid-cols-2">
        <div>
          <h2 className="h-section">Come upstairs</h2>
          <p className="mt-5 whitespace-pre-line text-lg">{site.address}</p>
          {site.hours.map((h) => (
            <p key={h.days} className="mt-4 text-lg font-extrabold">Open {h.days.toLowerCase()}, {h.time}</p>
          ))}
          <div className="mt-3 flex flex-wrap gap-x-7">
            {[site.phone, site.altPhone].filter(Boolean).map((n) => (
              <a key={n} href={phoneLink(n)} className="link py-2.5">{n}</a>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-7">
            {site.instagram.map((name) => (
              <a key={name} href={`https://www.instagram.com/${name}/`} target="_blank" rel="noopener noreferrer" className="link py-2.5">
                @{name}
              </a>
            ))}
          </div>
          {site.mapUrl && (
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-dark mt-5">Get directions</a>
          )}
        </div>
        <Image
          src="/images/pedicure-corner.jpg"
          alt="Pedicure chair beside shelves of hair and skin products"
          width={1280}
          height={960}
          sizes="(max-width: 768px) 100vw, 590px"
          className="h-auto w-full rounded-full"
        />
      </section>

      <section className="container-x pb-20">
        <Reveal>
          <h2 className="h-section">Inside Blue Heaven</h2>
        </Reveal>
        <ShopGallery photos={site.gallery} />
      </section>
    </main>
  );
}
