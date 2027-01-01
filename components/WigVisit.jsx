import Link from "next/link";
import { site, phoneLink } from "@/lib/site";
import { salonMenu } from "@/lib/salonMenu";
import { formateCurrency } from "@/utils/formatCurrency";

// Shared end of every wig page: what the shop does for wigs, and where it is.
export default function WigVisit() {
  const services = salonMenu.find((s) => s.id === "wigs").groups.flatMap((g) => g.items);
  return (
    <section className="bg-tint">
      <div className="container-x grid gap-x-16 gap-y-12 py-16 sm:py-[72px] md:grid-cols-2">
        <div>
          <h2 className="h-section text-brand">Fitting and care</h2>
          <ul className="mt-5">
            {services.map((s) => (
              <li key={s.name} className="flex justify-between gap-6 border-b border-slate-300 py-3.5">
                <span>{s.name}</span>
                <span className="whitespace-nowrap font-extrabold">{s.price != null ? formateCurrency(s.price) : "Ask for price"}</span>
              </li>
            ))}
          </ul>
          <Link href="/#products" className="link mt-4 inline-block py-2">Shop wig shampoo, tapes and tools</Link>
        </div>
        <div>
          <h2 className="h-section text-brand">Visit the shop</h2>
          <p className="mt-5 whitespace-pre-line text-lg">{site.address}</p>
          {site.landmark && <p className="mt-2 text-slate-700">{site.landmark}</p>}
          {site.hours.map((h) => (
            <p key={h.days} className="mt-4 text-lg font-extrabold">Open {h.days.toLowerCase()}, {h.time}</p>
          ))}
          <div className="mt-3 flex flex-wrap gap-x-7">
            {[site.phone, site.altPhone].filter(Boolean).map((n) => (
              <a key={n} href={phoneLink(n)} className="link py-2.5">{n}</a>
            ))}
          </div>
          {site.mapUrl && (
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-dark mt-5">Get directions</a>
          )}
        </div>
      </div>
    </section>
  );
}
