"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { formateCurrency } from "@/utils/formatCurrency";

// The salon price list. Customers pick a category or search, add services, see
// the total, and send the list on WhatsApp. Nothing is booked or paid here.
export default function SalonMenu({ menu }) {
  const [tab, setTab] = useState(menu.find((s) => s.id === "hair")?.id || menu[0].id);
  const [q, setQ] = useState("");
  // { "Group: Service": price or null }, in the order they were added.
  const [picks, setPicks] = useState({});

  const word = q.trim().toLowerCase();
  const sections = word ? menu : menu.filter((s) => s.id === tab);
  const groups = sections
    .flatMap((s) => s.groups)
    .map(({ group, items }) => ({
      group,
      items: items.filter((i) => !word || `${group} ${i.name}`.toLowerCase().includes(word)),
    }))
    .filter((g) => g.items.length > 0);

  const toggle = (key, price) =>
    setPicks((prev) => {
      const next = { ...prev };
      if (key in next) delete next[key];
      else next[key] = price;
      return next;
    });

  const keys = Object.keys(picks);
  const onRequest = keys.filter((k) => picks[k] == null).length;
  const sum = keys.reduce((n, k) => n + (picks[k] || 0), 0);
  const count = `${keys.length} ${keys.length === 1 ? "service" : "services"}`;

  let total = "Nothing added yet";
  let summary = "Your total will show here.";
  if (keys.length > 0) {
    total = onRequest === keys.length ? "Price on request" : `Total ${formateCurrency(sum)}`;
    summary = onRequest > 0 && onRequest < keys.length ? `${count}, ${onRequest} priced on request` : count;
  }

  const wa = whatsappLink(
    keys.length > 0
      ? `Hello ${site.wordmark}, I would like to book:\n${keys.map((k) => `- ${k}`).join("\n")}`
      : `Hello ${site.wordmark}, I would like to book a salon appointment.`
  );

  return (
    <section id="prices" className="container-x scroll-mt-20 py-16 sm:py-[72px]">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="flex-[1_1_320px]">
          <h2 className="h-section">Build your visit</h2>
          <p className="mt-3 max-w-[480px] text-slate-700">
            Add the services you want, check the total, then send the list to us on WhatsApp.
          </p>
        </div>
        <div className="flex-[0_1_340px] max-sm:flex-[1_1_100%]">
          <label htmlFor="find-service" className="label">Find a service</label>
          <input
            id="find-service"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try keratin or facial"
            className="input rounded-full"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Service categories">
        {menu.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={!word && s.id === tab}
            onClick={() => {
              setTab(s.id);
              setQ("");
            }}
            className="chip"
          >
            {s.title}
          </button>
        ))}
      </div>

      {groups.length === 0 && (
        <p className="mt-10 text-lg">No service matches that word. Try a shorter one, or call us on {site.phone}.</p>
      )}

      <div className="mt-9 gap-16 md:columns-2">
        {groups.map(({ group, items }) => (
          <div key={group} className="break-inside-avoid pb-9">
            <h3 className="mb-1.5 text-[22px] text-brand">{group}</h3>
            <ul>
              {items.map((item) => {
                const key = `${group}: ${item.name}`;
                const on = key in picks;
                return (
                  <li key={item.name} className="border-b border-line">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(key, item.price)}
                      className="flex min-h-[52px] w-full items-center gap-3.5 py-1.5 text-left"
                    >
                      <span className="min-w-0 flex-1 leading-tight">
                        {item.name}
                        {item.note && <span className="block text-sm text-muted">{item.note}</span>}
                      </span>
                      <span className="whitespace-nowrap font-extrabold tabular-nums">
                        {item.price != null ? formateCurrency(item.price) : "On request"}
                      </span>
                      <span
                        className={`w-[68px] rounded-full py-1.5 text-center text-sm font-bold ${
                          on ? "bg-danger text-white" : "bg-tint text-brand"
                        }`}
                      >
                        {on ? "Added" : "Add"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="sticky bottom-3 z-30 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-3xl bg-ink py-4 pl-6 pr-4 text-white">
        <div aria-live="polite" className="min-w-0 flex-[1_1_200px]">
          <p className="display text-[22px] leading-tight">{total}</p>
          <p className="text-[15px] text-[#d3d6de]">{summary}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {keys.length > 0 && (
            <button type="button" onClick={() => setPicks({})} className="btn border-2 border-slate-400 text-white hover:border-white">
              Clear
            </button>
          )}
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn bg-white text-ink hover:bg-tint">
              Book on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
