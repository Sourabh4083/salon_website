"use client";

import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { LogOut, ShoppingBag, Menu, X, Search, User, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";
import { useEffect, useRef, useState } from "react";
import { site, gstPercent } from "@/lib/site";
import { LogoMark } from "@/components/Logo";
import { formateCurrency } from "@/utils/formatCurrency";

const PRIMARY_LINKS = [
  { label: "Shop", href: "/#products" },
  { label: "Wigs", href: "/wigs" },
  { label: "Salon", href: "/salon" },
  { label: "Contact", href: "/contact" },
];

function SearchBox({ className = "", onSubmitted }) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");

  useEffect(() => {
    setQ(params.get("q") || "");
  }, [params]);

  const submit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (q.trim()) next.set("q", q.trim());
    router.push(`/${next.toString() ? `?${next}` : ""}#products`);
    onSubmitted?.();
  };

  return (
    <form onSubmit={submit} className={`relative ${className}`} role="search">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search products"
        className="h-11 w-full rounded-full border-2 border-slate-400 bg-white pl-10 pr-4 text-base placeholder:text-slate-500 focus:border-brand focus:outline-none"
        aria-label="Search products"
      />
    </form>
  );
}

function AccountLinks({ user, onNavigate, onLogout, itemClass }) {
  return (
    <>
      <Link href="/profile" onClick={onNavigate} className={itemClass}>
        My account
      </Link>
      <Link href="/my-orders" onClick={onNavigate} className={itemClass}>
        My orders
      </Link>
      {user.role === "admin" && (
        <>
          <Link href="/admin" onClick={onNavigate} className={itemClass}>
            Admin dashboard
          </Link>
          <Link href="/admin/manage-products" onClick={onNavigate} className={itemClass}>
            Manage products
          </Link>
          <Link href="/admin/orders" onClick={onNavigate} className={itemClass}>
            All orders
          </Link>
        </>
      )}
      <button onClick={onLogout} className={`${itemClass} w-full text-left text-red-700`}>
        <LogOut className="mr-2 inline h-4 w-4" />
        Log out
      </button>
    </>
  );
}

function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const firstName = (user.name || "Account").split(" ")[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 items-center gap-1.5 font-semibold hover:text-brand"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <User className="h-[18px] w-[18px]" />
        <span className="max-w-[7rem] truncate">{firstName}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div role="menu" className="card absolute right-0 z-10 mt-1 w-56 py-1 text-sm">
          <div className="border-b border-line px-4 py-3">
            <p className="truncate font-semibold">{user.name}</p>
            {user.phone && <p className="truncate text-xs text-muted">{user.phone}</p>}
          </div>
          <AccountLinks
            user={user}
            onNavigate={() => setOpen(false)}
            onLogout={onLogout}
            itemClass="block px-4 py-2.5 hover:bg-slate-50"
          />
        </div>
      )}
    </div>
  );
}

export default function Navbar({ categories = [] }) {
  const { totalItem, logout, user } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const params = useSearchParams();

  useEffect(() => setIsOpen(false), [pathname, params]);

  // Stop the page behind the mobile menu from scrolling.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    window.location.href = "/";
  };

  const isAdminArea = pathname.startsWith("/admin");
  // Send people back to where they were after signing in.
  const loginHref =
    pathname && pathname !== "/" && !pathname.startsWith("/login") && !pathname.startsWith("/register")
      ? `/login?redirect=${encodeURIComponent(pathname)}`
      : "/login";
  const registerHref = loginHref.replace("/login", "/register");

  const isActive = (link) => {
    if (link.href.startsWith("/#")) return pathname === "/" || pathname.startsWith("/product/");
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="container-x flex h-[75px] items-center justify-between gap-3 lg:gap-6">
        <Link href="/" className="flex min-w-0 items-center gap-3 leading-none">
          <LogoMark priority className="h-11 w-auto shrink-0 sm:h-12" />
          <span className="min-w-0">
            <span className="display block whitespace-nowrap text-xl leading-tight text-brand">{site.wordmark}</span>
            <span className="block whitespace-nowrap text-[13px] font-bold leading-tight sm:text-[15px]">{site.strapline}</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 md:gap-5">
          {!isAdminArea && <SearchBox className="hidden w-52 lg:block" />}

          {!isAdminArea && (
            <nav className="hidden items-center gap-5 whitespace-nowrap font-semibold md:flex" aria-label="Main">
              {PRIMARY_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive(link) ? "page" : undefined}
                  className={`nav-link py-2.5 hover:text-brand ${isActive(link) ? "is-active text-brand" : ""}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}

          <div className="hidden md:block">
            {user ? (
              <UserMenu user={user} onLogout={handleLogout} />
            ) : (
              <Link href={loginHref} className="flex min-h-11 items-center whitespace-nowrap font-semibold hover:text-brand">
                Sign in
              </Link>
            )}
          </div>

          <Link
            href="/cart"
            className="relative grid h-11 w-11 place-items-center hover:text-brand"
            aria-label={`Cart, ${totalItem} ${totalItem === 1 ? "item" : "items"}`}
          >
            <ShoppingBag className="h-6 w-6" />
            {totalItem > 0 && (
              <span className="absolute right-0 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-danger px-1 text-xs font-bold text-white">
                {totalItem}
              </span>
            )}
          </Link>

          <button
            className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu: full-height panel */}
      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[76px] z-50 overflow-y-auto border-t border-line bg-bg md:hidden">
          <div className="container-x flex min-h-full flex-col py-6">
            {!isAdminArea && <SearchBox className="mb-6" onSubmitted={() => setIsOpen(false)} />}
            {!isAdminArea && (
              <nav className="divide-y divide-line border-y border-line" aria-label="Main">
                {PRIMARY_LINKS.map((link) => (
                  <Link key={link.label} href={link.href} className="display block py-4 text-2xl">
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}

            {!isAdminArea && categories.length > 0 && (
              <div className="mt-8">
                <p className="eyebrow">Categories</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <Link
                      key={c}
                      href={`/?category=${encodeURIComponent(c)}#products`}
                      className="chip flex items-center first-letter:uppercase"
                    >
                      {c}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <p className="eyebrow">Account</p>
              {user ? (
                <div className="mt-3 divide-y divide-line border-y border-line text-sm">
                  <div className="py-3">
                    <p className="truncate font-semibold">{user.name}</p>
                    {user.phone && <p className="truncate text-xs text-muted">{user.phone}</p>}
                  </div>
                  <AccountLinks
                    user={user}
                    onNavigate={() => setIsOpen(false)}
                    onLogout={handleLogout}
                    itemClass="block py-3.5"
                  />
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link href={loginHref} className="btn-outline">
                    Sign in
                  </Link>
                  <Link href={registerHref} className="btn-primary">
                    Create account
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </header>
  );
}
