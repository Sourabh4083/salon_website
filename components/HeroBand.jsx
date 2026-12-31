import Image from "next/image";

// Blue band at the top of the home and salon pages: words on the left, two
// shop photos in arches on the right. `photos` is [{ src, alt, position }].
export default function HeroBand({ title, text, photos, children }) {
  return (
    <section className="overflow-hidden bg-brand text-white">
      <div className="container-x grid items-end gap-12 pt-14 md:grid-cols-[1.15fr_1fr] md:gap-10">
        <div className="self-center md:pb-14">
          <h1 className="text-[clamp(42px,6.2vw,84px)] leading-[0.98] tracking-[-0.02em]">{title}</h1>
          <p className="mt-7 max-w-[460px] text-lg text-[#dfe6fb]">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        </div>
        <div className="grid grid-cols-2 items-end gap-4">
          {photos.slice(0, 2).map((photo, i) => (
            <div key={photo.src} className={`arch relative ${i === 0 ? "aspect-[1/2]" : "aspect-[1/1.6]"}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(max-width: 768px) 45vw, 270px"
                className="object-cover"
                style={photo.position ? { objectPosition: photo.position } : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
