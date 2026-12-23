import React, { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { useProducts } from "../hooks/useProducts";
import { urlFor } from "../lib/imageUrl";

import coinHeroFrame from "../assets/coinpage.jpeg";

// Add to src/assets: coin-banner (2880x696) and coin-banner-mobile (1080x1080)
const bannerFiles = import.meta.glob(
  "../assets/coin-banner{,-mobile}.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" }
);
const findBanner = (name) =>
  Object.entries(bannerFiles).find(([path]) =>
    path.includes(`/${name}.`)
  )?.[1];

const wideBanner = findBanner("coin-banner");
const mobileBanner = findBanner("coin-banner-mobile");

// Set to true only if your Figma export already has the heading and text on it
const TEXT_IN_IMAGE = false;

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;

const HEADING = "font-['Cinzel']";
const BODY = "font-['Plus_Jakarta_Sans']";
const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function openWhatsApp(message) {
  const phone = (WHATSAPP_NUMBER || "").replace(/\D/g, "");

  if (!phone) {
    alert("WhatsApp number is not configured.");
    return;
  }

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

export default function CoinsPage() {
  const { products = [], loading, error } = useProducts();

  const countries = useMemo(() => {
    const grouped = new Map();

    products.forEach((product) => {
      if (product.category?.toLowerCase() !== "coins") return;
      if (typeof product.country !== "string") return;

      const name = product.country.trim();
      if (!name) return;

      const key = name.toLowerCase();
      if (!grouped.has(key)) grouped.set(key, { name, products: [] });
      grouped.get(key).products.push(product);
    });

    return Array.from(grouped.values())
      .map((country) => {
        const sorted = [...country.products].sort((a, b) => {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return (a.displayOrder ?? 999) - (b.displayOrder ?? 999);
        });
        const imageProduct = sorted.find((p) => p.coverImage) || sorted[0];

        return {
          name: country.name,
          image: imageProduct?.coverImage,
          productName: imageProduct?.name || "",
          year: sorted.find((p) => p.year)?.year || "",
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [products]);

  const otherCountries = countries.filter(
    (country) => country.name.toLowerCase() !== "india"
  );

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F1E3] px-5 py-8">
        <div className="mx-auto max-w-[1300px] animate-pulse">
          <div className="aspect-square bg-[#0F3D3A]/10 md:aspect-video" />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square bg-[#0F3D3A]/10" />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#F7F1E3] px-5 text-center">
        <div>
          <h2 className={`${HEADING} text-2xl font-semibold text-[#0F3D3A]`}>
            Unable to load coin collections
          </h2>
          <p className={`${BODY} mt-3 text-base text-[#0F3D3A]/70`}>
            Please try again later.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#F7F1E3] pb-16">
      {/* INDIA HERO */}
     {/* HERO SECTION - Full Image, No Cropping */}
<section className="px-4 pt-5 md:px-8 md:pt-7">
  <motion.div
    initial="hidden"
    animate="show"
    variants={fadeUp}
    className="relative mx-auto max-w-[1400px] bg-[#0F3D3A]"
  >
    {/* Banner Image */}
    <picture>
      {mobileBanner && (
        <source media="(max-width: 767px)" srcSet={mobileBanner} />
      )}
      <img
        src={wideBanner || coinHeroFrame}
        alt="India coin collection"
        className="block h-auto w-full object-contain md:object-cover md:object-center"
      />
    </picture>

    {/* Text Overlay (Desktop & Tablet) / Stacked Below on Mobile */}
    <div className="relative bg-[#0F3D3A] px-6 py-8 text-center md:absolute md:inset-y-0 md:left-0 md:flex md:w-[56%] md:flex-col md:items-start md:justify-center md:bg-transparent md:px-12 md:py-0 md:text-left">
      {!TEXT_IN_IMAGE && (
        <>
          <p
            className={`${BODY} mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5DABF] md:text-xs md:text-[#6C151E]`}
          >
            The Indian Collection
          </p>

          <h1
            className={`${HEADING} text-4xl font-bold leading-tight text-[#F5DABF] md:text-5xl md:text-[#0F3D3A] lg:text-6xl`}
          >
            India
          </h1>

          <p
            className={`${BODY} mx-auto mt-3 max-w-md text-sm leading-6 text-white/85 md:mx-0 md:text-[15px] md:leading-6 md:text-[#0F3D3A]/80`}
          >
            Explore a collection celebrating India&apos;s rich numismatic
            heritage, history and craftsmanship.
          </p>
        </>
      )}

      <button
        type="button"
        onClick={() =>
          openWhatsApp(
            "Hello Vibgyor Equator, I'm interested in your India coin collection. Could you please share more details?"
          )
        }
        className={`${BODY} group mt-5 inline-flex items-center gap-3.5 bg-[#F5DABF] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0F3D3A] transition-colors duration-300 hover:bg-white md:mt-6 md:bg-[#0F3D3A] md:text-[#F5DABF] md:hover:bg-[#6C151E]`}
      >
        Enquire Now
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </button>
    </div>
  </motion.div>
</section>

      {/* OTHER COUNTRIES */}
      <section className="mx-auto max-w-[1200px] px-4 pt-12 md:px-10 md:pt-16">
        <div className="mb-7 flex flex-col justify-between gap-3 border-b border-[#0F3D3A]/15 pb-5 md:flex-row md:items-end">
          <h2
            className={`${HEADING} text-3xl font-bold leading-tight text-[#0F3D3A] md:text-4xl`}
          >
            Explore by Country
          </h2>

          <p
            className={`${BODY} max-w-md text-base leading-7 text-[#0F3D3A]/80 md:text-sm`}
          >
            Discover coins from around the world, each reflecting a unique
            history, culture and heritage.
          </p>
        </div>

        {otherCountries.length > 0 ? (
          <motion.div
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.08 }}
            className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4"
          >
            {otherCountries.map((country) => (
              <motion.article
                key={country.name}
                variants={fadeUp}
                className="group flex min-w-0 flex-col"
              >
                <div className="aspect-square overflow-hidden bg-[#EDE6D8]">
                  {country.image ? (
                    <img
                      src={urlFor(country.image)
                        .width(700)
                        .auto("format")
                        .quality(88)
                        .url()}
                      alt={`${country.name} coin collection`}
                      loading="lazy"
                      className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`${BODY} flex h-full items-center justify-center text-sm text-[#0F3D3A]/60`}
                    >
                      Image coming soon
                    </div>
                  )}
                </div>

                <div className="flex-1 pb-3 pt-3">
                  <h3
                    className={`${HEADING} text-lg font-bold leading-snug text-[#0F3D3A]`}
                  >
                    {country.name}
                  </h3>

                  {country.productName && (
                    <p
                      className={`${BODY} mt-1 text-sm leading-5 text-[#0F3D3A]/75`}
                    >
                      {country.productName}
                    </p>
                  )}

                  {country.year && (
                    <p
                      className={`${BODY} mt-1 text-sm font-semibold text-[#6C151E]`}
                    >
                      {country.year}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      `Hello Vibgyor Equator, I'm interested in the ${country.name} coin collection. Could you please share more details?`
                    )
                  }
                  className={`${BODY} inline-flex w-full items-center justify-center gap-2 border border-[#0F3D3A] px-2 py-2.5 text-sm font-semibold text-[#0F3D3A] transition-colors hover:bg-[#0F3D3A] hover:text-[#F5DABF]`}
                >
                  Enquire Now <ArrowUpRight size={15} />
                </button>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <p
            className={`${BODY} py-12 text-center text-base text-[#0F3D3A]/70`}
          >
            We are adding more countries to our coin catalogue. Please check
            back soon.
          </p>
        )}
      </section>
    </main>
  );
}