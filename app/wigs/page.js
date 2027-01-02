import HeroBand from "@/components/HeroBand";
import JsonLd from "@/components/JsonLd";
import WigRanges from "@/components/WigRanges";
import WigVisit from "@/components/WigVisit";
import { site, whatsappLink } from "@/lib/site";
import { trailData } from "@/lib/structuredData";
import { wigRange } from "@/lib/wigs";

export const metadata = {
  title: "Wig shop in Raipur for women and men",
  description: `Buy wigs, hair patches, toppers and extensions online or at ${site.shortName}, near Fafadih Chowk, Raipur. Women's and men's wig prices.`,
  alternates: { canonical: "/wigs" },
};

export default function WigsPage() {
  const wa = whatsappLink(`Hello ${site.wordmark}, I would like to order a wig.`);
  return (
    <main>
      <JsonLd data={trailData([["Home", "/"], ["Wigs", "/wigs"]])} />
      <HeroBand
        title="Your wig shop in Raipur."
        text="Wigs for women and men, hair patches, toppers, bangs and extensions. Order online on WhatsApp, or try them at our shop."
        photos={[wigRange("women").sheetCrop, wigRange("men").sheetCrop]}
      >
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-light">Order on WhatsApp</a>}
      </HeroBand>
      <section className="container-x py-16 sm:py-[72px]">
        <h2 className="h-section">Choose a range</h2>
        <WigRanges />
      </section>
      <WigVisit />
    </main>
  );
}
