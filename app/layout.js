import { Suspense } from "react";
import { Archivo } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CompleteProfileBanner from "@/components/CompleteProfileBanner";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";
import { getCurrentUser } from "@/lib/auth";
import { getCategories } from "@/lib/products";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { businessData } from "@/lib/structuredData";
import { Analytics } from "@vercel/analytics/next";

// One family for everything; the width axis gives headings their wide cut.
const body = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    siteName: site.name,
    type: "website",
    images: [{ url: "/images/logo.png", width: 1254, height: 1254, alt: site.name }],
  },
};

// Keep only what the UI needs.
function publicUser(u) {
  if (!u) return null;
  const { id, name, phone, role, profileComplete } = u;
  return { id, name, phone, role, profileComplete };
}

export default async function RootLayout({ children }) {
  // Read the session cookie once on the server so the browser never has to
  // ask "who am I?" before it can render the navbar or load the cart.
  const [userPayload, categories] = await Promise.all([
    getCurrentUser(),
    getCategories().catch(() => []),
  ]);
  const user = publicUser(userPayload);

  return (
    <html lang="en" className={body.variable}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={businessData()} />
        {/* Scroll-reveal content starts hidden; without JavaScript, show it. */}
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
        <Toaster
          position="top-right"
          gutter={10}
          containerStyle={{ top: 16, right: 16, bottom: 16, left: 16 }}
          toastOptions={{
            duration: 3000,
            style: {
              maxWidth: "min(360px, calc(100vw - 32px))",
              padding: "12px 16px",
              borderRadius: "16px",
              border: "2px solid #111318",
              background: "#ffffff",
              color: "#111318",
              fontSize: "15px",
              fontWeight: 500,
              lineHeight: 1.4,
              boxShadow: "0 12px 32px -12px rgba(17, 19, 24, 0.35)",
            },
            success: {
              iconTheme: { primary: "#0b2a8f", secondary: "#ffffff" },
            },
            error: {
              duration: 5000,
              iconTheme: { primary: "#c40a12", secondary: "#ffffff" },
            },
          }}
        />
        <CartProvider initialUser={user}>
          {/* Navbar reads useSearchParams, which needs a Suspense boundary. */}
          <Suspense fallback={<div className="h-[76px] border-b border-line bg-bg" />}>
            <Navbar categories={categories} />
          </Suspense>
          <CompleteProfileBanner />
          <div className="flex-1">{children}</div>
          <Footer categories={categories} user={user} />
          <WhatsAppFloat />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  );
}
