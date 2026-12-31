"use client";
import { useCart } from "@/context/CartContext";
import { formateCurrency } from "@/utils/formatCurrency";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { orderTotals } from "@/lib/totals";
import { site, gstPercent } from "@/lib/site";

export default function CartPage() {
  const { cartItem, removeFromCart, updateQuantity, totalItem } = useCart();

  // Same function the server uses to decide what is charged.
  const { subtotal, shipping, total, gst } = orderTotals(
    cartItem.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  const toFree = Math.max(0, site.shipping.freeAt - subtotal);
  const progress = Math.min(100, (subtotal / site.shipping.freeAt) * 100);

  if (cartItem.length === 0) {
    return (
      <main className="container-x py-20">
        <div className="panel mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-tint text-brand-ink">
            <ShoppingBag className="h-7 w-7" />
          </span>
          <h1 className="text-2xl font-medium">Your cart is empty</h1>
          <p className="max-w-sm text-slate-700">
            You have not added anything yet. Have a look through the collection.
          </p>
          <Link href="/#products" className="btn-primary mt-2">
            Start shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container-x py-8 sm:py-12">
      <h1 className="h-page">
        Your cart <span className="text-lg font-semibold tracking-normal text-muted">({totalItem} {totalItem === 1 ? "item" : "items"})</span>
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <section className="space-y-4">
          {/* Free shipping bar */}
          <div>
            <p className="font-bold">
              {toFree > 0 ? (
                <>Add <span className="font-semibold">{formateCurrency(toFree)}</span> more for free delivery</>
              ) : (
                <span className="font-bold">You have free delivery</span>
              )}
            </p>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-tint">
              <div
                className="h-full rounded-full bg-brand transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="divide-y divide-line border-b border-line">
            {cartItem.map((item) => (
              <li key={item._id} className="flex gap-4 py-5">
                <Link href={`/product/${item._id}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-tint sm:h-28 sm:w-28">
                  {item.image && (
                    <Image src={item.image} alt={item.title} fill sizes="112px" className="cutout object-cover" />
                  )}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <Link href={`/product/${item._id}`} className="line-clamp-3 text-lg font-bold leading-snug hover:text-brand">
                      {item.title}
                    </Link>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted transition hover:bg-red-50 hover:text-danger"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 text-sm text-muted">{formateCurrency(item.price)} each</p>

                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center overflow-hidden rounded-full border-2 border-ink">
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="grid h-11 w-11 place-items-center hover:bg-slate-100" aria-label="Decrease quantity">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-extrabold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="grid h-11 w-11 place-items-center hover:bg-slate-100" aria-label="Increase quantity">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="display text-xl">{formateCurrency(item.price * item.quantity)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <Link href="/#products" className="link inline-block py-2">
            Continue shopping
          </Link>
        </section>

        {/* Summary */}
        <aside className="panel h-fit p-7 lg:sticky lg:top-24">
          <h2 className="text-2xl">Order summary</h2>
          <dl className="mt-4 space-y-3">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-medium">{formateCurrency(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd className="font-medium">{shipping === 0 ? "Free" : formateCurrency(shipping)}</dd></div>
            <div className="h-0.5 bg-ink" />
            <div className="flex justify-between text-base"><dt className="font-semibold">Total</dt><dd className="display text-[26px]">{formateCurrency(total)}</dd></div>
            <p className="text-right text-[15px] text-slate-700">Includes {formateCurrency(gst, 2)} GST ({gstPercent}%)</p>
          </dl>
          <Link href="/checkout" className="btn-primary mt-6 w-full py-3.5">
            Proceed to checkout <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-[15px] text-slate-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Secure checkout powered by Razorpay
          </p>
        </aside>
      </div>
    </main>
  );
}
