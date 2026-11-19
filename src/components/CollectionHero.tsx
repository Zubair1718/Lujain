"use client";

import Image from "next/image";

export default function CollectionHero({
  title = "WOMENSWEAR",
}: {
  title?: string;
}) {
  return (
    <section className="relative w-full h-[250px] md:h-[420px] overflow-hidden bg-[#D4B690]">
      {/* Warm champagne-sandstone editorial gradient echoing Shaira's collection hero */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #D9BC97 0%, #DFC6A3 50%, #D2B189 100%)",
        }}
      />

      {/* Left Editorial Model Frame */}
      <div className="absolute inset-y-0 left-0 w-[44%] sm:w-[34%] md:w-[30%] overflow-hidden">
        <Image
          src="/images/catalog/midnight-bloom-primary.jpg"
          alt="Lujain Dubai Midnight Bloom Bisht"
          fill
          priority
          sizes="(max-width: 768px) 44vw, 30vw"
          className="object-cover object-[50%_14%] scale-[1.08]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(217,188,151,0) 55%, rgba(217,188,151,0.92) 96%, #DFC6A3 100%)",
          }}
        />
      </div>

      {/* Right Editorial Model Frame */}
      <div className="absolute inset-y-0 right-0 w-[44%] sm:w-[34%] md:w-[30%] overflow-hidden">
        <Image
          src="/images/catalog/mustard-kaftan-primary.jpg"
          alt="Lujain Dubai Saffron Gold Organza Kaftan"
          fill
          priority
          sizes="(max-width: 768px) 44vw, 30vw"
          className="object-cover object-[50%_10%] scale-[1.08]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(270deg, rgba(210,177,137,0) 55%, rgba(217,188,151,0.92) 96%, #DFC6A3 100%)",
          }}
        />
      </div>

      {/* Subtle global readability veil */}
      <div className="absolute inset-0 bg-black/[0.08]" />

      {/* Centered Serif Display Title */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 flex items-center justify-center">
        <h1 className="font-serif text-white text-[28px] sm:text-[38px] md:text-[46px] font-normal tracking-[0.14em] uppercase text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.22)]">
          {title}
        </h1>
      </div>
    </section>
  );
}
