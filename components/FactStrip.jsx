// Black strip under the hero. `items` is [{ title, text }]; `big` is for prices.
export default function FactStrip({ items, label, big = false }) {
  return (
    <section aria-label={label} className="bg-ink text-white">
      <dl className={`container-x grid gap-x-8 gap-y-5 py-6 lg:grid-cols-4 ${big ? "grid-cols-2" : "sm:grid-cols-2"}`}>
        {items.map((item) => (
          <div key={item.title + item.text} className="flex flex-col-reverse justify-end">
            <dt className="text-[#d3d6de]">{item.text}</dt>
            <dd className={`display leading-tight ${big ? "text-[32px]" : "text-xl"}`}>{item.title}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
