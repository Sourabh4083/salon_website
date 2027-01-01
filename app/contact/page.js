import Image from "next/image";
import ShopMap from "@/components/ShopMap";
import { site, whatsappLink, phoneLink } from "@/lib/site";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact us",
  description: `Phone, WhatsApp, address and opening hours for ${site.name}.`,
};

export default function ContactPage() {
  const wa = whatsappLink(`Hello ${site.wordmark}, I have a question.`);

  return (
    <main>
      <section className="overflow-hidden bg-brand text-white">
        <div className="container-x grid items-end gap-x-16 gap-y-10 pt-14 md:grid-cols-[1fr_480px]">
          <div className="self-center md:pb-14">
            <h1 className="h-page">Call, message or come in.</h1>
            <div className="mt-6 flex flex-col items-start gap-2">
              {[site.phone, site.altPhone].filter(Boolean).map((n) => (
                <a
                  key={n}
                  href={phoneLink(n)}
                  className="display whitespace-nowrap py-1 text-[clamp(24px,3vw,38px)] leading-tight underline decoration-[3px] underline-offset-8"
                >
                  {n}
                </a>
              ))}
            </div>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-light mt-8">
                Chat on WhatsApp
              </a>
            )}
          </div>
          <div className="arch relative aspect-square w-full max-w-[480px]">
            <Image
              src="/images/brand-wall.jpg"
              alt="Long dark wig on display in front of the Blue Heaven logo wall"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
              style={{ objectPosition: "52% 50%" }}
            />
          </div>
        </div>
      </section>

      <section className="container-x grid gap-x-16 gap-y-10 py-16 sm:py-[72px] md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="h-section">Find us</h2>
          <p className="mt-5 whitespace-pre-line text-lg">{site.address}</p>
          {site.landmark && <p className="mt-2 text-muted">{site.landmark}</p>}
          {site.hours.map((h) => (
            <p key={h.days} className="mt-4 text-lg font-extrabold">Open {h.days.toLowerCase()}, {h.time}</p>
          ))}
          {site.mapUrl && (
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-dark mt-5">Get directions</a>
          )}
          {site.instagram.length > 0 && (
            <>
              <h3 className="mt-8 text-xl">Instagram</h3>
              {site.instagram.map((name) => (
                <p key={name}>
                  <a href={`https://www.instagram.com/${name}/`} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
                    @{name}
                  </a>
                </p>
              ))}
            </>
          )}
          {site.gstin && <p className="mt-5 text-muted">GSTIN {site.gstin}</p>}
        </div>
        <ShopMap className="min-h-[360px] md:min-h-[440px]" />
      </section>
    </main>
  );
}
