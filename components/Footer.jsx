import Link from "next/link";
import { site, policies, whatsappLink, phoneLink } from "@/lib/site";

export default function Footer({ categories = [], user = null }) {
  const wa = whatsappLink(`Hello ${site.wordmark}, I have a question.`);
  const hasVisit = site.address || site.hours.length > 0 || site.phone || wa;
  const title = "mb-2 text-[17px] text-white";

  return (
    <footer className="bg-ink text-[#d3d6de]">
      <div className="container-x grid gap-x-10 gap-y-8 pb-7 pt-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className={title}>Shop</h2>
          <ul>
            <li><Link href="/#products" className="footer-link">All products</Link></li>
            {categories.slice(0, 6).map((c) => (
              <li key={c}>
                <Link href={`/?category=${encodeURIComponent(c)}#products`} className="footer-link first-letter:uppercase">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={title}>Wigs, salon and help</h2>
          <ul>
            <li><Link href="/wigs/women" className="footer-link">Women&apos;s wigs</Link></li>
            <li><Link href="/wigs/men" className="footer-link">Men&apos;s wigs</Link></li>
            <li><Link href="/salon" className="footer-link">Salon services</Link></li>
            <li><Link href="/my-orders" className="footer-link">Track an order</Link></li>
            {/* Sign-in and sign-up links only make sense for guests. */}
            {!user && (
              <>
                <li><Link href="/login" className="footer-link">Sign in</Link></li>
                <li><Link href="/register" className="footer-link">Create account</Link></li>
              </>
            )}
          </ul>
        </div>

        <nav aria-label="Policies">
          <h2 className={title}>Policies</h2>
          <ul>
            {policies.map((p) => (
              <li key={p.href}><Link href={p.href} className="footer-link">{p.label}</Link></li>
            ))}
          </ul>
        </nav>

        {hasVisit && (
          <div>
            <h2 className={title}>Visit us</h2>
            {site.address && <p className="whitespace-pre-line py-1.5">{site.address}</p>}
            {site.hours.map((h) => (
              <p key={h.days} className="py-1.5">{h.days}, {h.time}</p>
            ))}
            <ul>
              {site.mapUrl && (
                <li><a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="footer-link underline underline-offset-4">Open in Maps</a></li>
              )}
              {[site.phone, site.altPhone].filter(Boolean).map((n) => (
                <li key={n}><a href={phoneLink(n)} className="footer-link">{n}</a></li>
              ))}
              {wa && (
                <li><a href={wa} target="_blank" rel="noopener noreferrer" className="footer-link">Chat on WhatsApp</a></li>
              )}
              {site.instagram.map((name) => (
                <li key={name}><a href={`https://www.instagram.com/${name}/`} target="_blank" rel="noopener noreferrer" className="footer-link">@{name}</a></li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="container-x">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1.5 border-t border-slate-700 pb-24 pt-5 text-[15px]">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>GSTIN {site.gstin}. Payments secured by Razorpay.</p>
        </div>
      </div>
    </footer>
  );
}
