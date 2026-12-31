import Link from "next/link";
import { Package, ArrowRight, CheckCircle2, Truck, XCircle } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { dbConnect } from "@/lib/dbConnect";
import Order from "@/models/Order";
import { formateCurrency } from "@/utils/formatCurrency";
import { site, gstPercent } from "@/lib/site";
import AutoRefresh from "@/components/AutoRefresh";
import { addressLines } from "@/lib/address";

export const metadata = { title: "My orders" };

const STEPS = ["pending", "shipped", "delivered"];
const STEP_LABEL = { pending: "Placed", shipped: "Shipped", delivered: "Delivered" };

function StatusTimeline({ status }) {
  if (status === "cancelled") {
    return (
      <p className="flex items-center gap-2 text-sm font-medium text-red-600">
        <XCircle className="h-4 w-4" /> Order cancelled
      </p>
    );
  }
  const idx = STEPS.indexOf(status);
  return (
    <ol className="flex gap-2">
      {STEPS.map((s, i) => {
        const done = i <= idx;
        return (
          <li key={s} className="min-w-0 flex-1">
            <span className={`block h-3 rounded-full ${done ? "bg-brand" : "bg-slate-200"}`} />
            <span className={`mt-2 block text-[15px] ${done ? "font-extrabold" : "text-muted"}`}>
              {STEP_LABEL[s]}
              {done && <span className="sr-only"> (done)</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

const DATE = { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" };

function StatusDates({ order }) {
  const rows = [
    ["Shipped on", order.shippedAt],
    ["Delivered on", order.deliveredAt],
    ["Cancelled on", order.deliveryStatus === "cancelled" ? order.cancelledAt : null],
  ].filter(([, date]) => date);
  if (rows.length === 0) return null;
  return (
    <dl className="mt-4 space-y-1 text-xs">
      {rows.map(([label, date]) => (
        <div key={label} className="flex justify-between gap-3">
          <dt className="text-muted">{label}</dt>
          <dd className="font-medium">{new Date(date).toLocaleDateString("en-IN", DATE)}</dd>
        </div>
      ))}
    </dl>
  );
}

// Courier details entered by the shop when the parcel is handed over.
function Tracking({ order }) {
  if (order.deliveryStatus === "cancelled") return null;
  if (!order.courier && !order.trackingNumber && !order.trackingUrl) return null;
  return (
    <div className="mt-4 rounded-lg border border-line bg-white p-4 text-[15px]">
      {order.courier && (
        <p><span className="text-muted">Courier: </span><span className="font-medium">{order.courier}</span></p>
      )}
      {order.trackingNumber && (
        <p className="mt-0.5">
          <span className="text-muted">Tracking no: </span>
          <span className="select-all font-mono font-semibold">{order.trackingNumber}</span>
        </p>
      )}
      {order.trackingUrl && (
        <a href={order.trackingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full">
          <Truck className="h-3.5 w-3.5" /> Track package
        </a>
      )}
    </div>
  );
}

export default async function MyOrdersPage() {
  await dbConnect();
  const user = await getCurrentUser();

  if (!user) {
    return (
      <main className="container-x py-20 text-center">
        <h1 className="text-2xl font-medium">Sign in to see your orders</h1>
        <Link href="/login?redirect=/my-orders" className="btn-primary mt-6">Sign in</Link>
      </main>
    );
  }

  const orders = await Order.find({ user: user.id, paymentStatus: "paid" }).sort({ createdAt: -1 }).lean();

  if (orders.length === 0) {
    return (
      <main className="container-x py-20">
        <div className="card mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-tint text-brand-ink">
            <Package className="h-7 w-7" />
          </span>
          <h1 className="text-2xl font-medium">No orders yet</h1>
          <p className="max-w-sm text-sm text-muted">When you place an order it will show up here with its delivery status.</p>
          <Link href="/#products" className="btn-primary mt-2">Start shopping <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container-x py-8 sm:py-12">
      {/* Picks up status changes made by the shop without a page reload. */}
      <AutoRefresh />
      <h1 className="h-page">My orders</h1>
      <p className="mt-2 text-muted">{orders.length} {orders.length === 1 ? "order" : "orders"}</p>

      <div className="mt-8 space-y-6">
        {orders.map((order) => {
          const id = String(order._id);
          return (
            <article key={id} className="overflow-hidden rounded-3xl border-2 border-ink">
              <header className="flex flex-wrap items-center justify-between gap-3 bg-tint px-6 py-5">
                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <p className="text-[15px] text-slate-700">Order</p>
                    <p className="text-lg font-extrabold">#{id.slice(-8).toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-[15px] text-slate-700">Placed on</p>
                    <p className="text-lg font-extrabold">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                  <div>
                    <p className="text-[15px] text-slate-700">Total</p>
                    <p className="text-lg font-extrabold">{formateCurrency(order.totalAmount)}</p>
                  </div>
                </div>
                <span className={`pill bg-white ${order.paymentStatus === "paid" ? "text-success" : "text-accent"}`}>
                  <CheckCircle2 className="h-3.5 w-3.5" /> {order.paymentStatus === "paid" ? "Paid" : "Payment pending"}
                </span>
              </header>

              <div className="grid gap-x-14 gap-y-7 p-6 md:grid-cols-2">
                <div>
                <ul className="divide-y divide-line">
                  {order.cartItem.map((item, i) => (
                    <li key={i} className="flex items-center justify-between gap-4 py-3">
                      <div className="min-w-0">
                        <Link href={`/product/${item.product}`} className="font-bold leading-snug hover:text-brand">
                          {item.title}
                        </Link>
                        <p className="text-[15px] text-slate-700">Qty {item.quantity} × {formateCurrency(item.price)}</p>
                      </div>
                      <p className="font-semibold">{formateCurrency(item.price * item.quantity)}</p>
                    </li>
                  ))}
                </ul>
                {/* Orders placed before the GST breakup was stored only have a total. */}
                {order.taxableAmount != null && (
                  <dl className="mt-3 space-y-1 border-t border-line pt-3 text-[15px] text-slate-700">
                    <div className="flex justify-between"><dt>Delivery</dt><dd>{order.shippingAmount ? formateCurrency(order.shippingAmount) : "Free"}</dd></div>
                    <div className="flex justify-between"><dt>Taxable value</dt><dd>{formateCurrency(order.taxableAmount, 2)}</dd></div>
                    <div className="flex justify-between"><dt>GST ({gstPercent}%) included</dt><dd>{formateCurrency(order.gstAmount, 2)}</dd></div>
                    <div className="flex justify-between"><dt>Seller GSTIN</dt><dd>{site.gstin}</dd></div>
                  </dl>
                )}
                </div>

                <div>
                  <p className="mb-3.5 text-xl font-extrabold">Delivery status</p>
                  <StatusTimeline status={order.deliveryStatus || "pending"} />
                  <StatusDates order={order} />
                  <Tracking order={order} />
                  {order.shippingAddress ? (
                    <div className="mt-4 text-[15px] text-slate-700">
                      <p className="font-semibold text-slate-700">Ship to: {order.shippingAddress.name}</p>
                      {addressLines(order.shippingAddress).map((line) => <p key={line}>{line}</p>)}
                    </div>
                  ) : order.userInfo?.address ? (
                    <p className="mt-4 whitespace-pre-line text-[15px] text-slate-700">
                      <span className="font-semibold text-slate-700">Ship to:</span> {order.userInfo.address}
                    </p>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
