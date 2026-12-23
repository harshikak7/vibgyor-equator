import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { urlFor } from "../lib/imageUrl";
import ClosingCta from "../components/ClosingCta";
import Footer from "../components/Footer";
import jewelleryHero from "../assets/jewellery.jpeg";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;
const CATEGORY = "gems-jewellery";

const HEADING = "font-['Cinzel']";
const BODY = "font-['Plus_Jakarta_Sans']";

// Optional hero images in src/assets: jewellery-left.* and jewellery-right.*
// Until you add them, both frames use jewellery.jpeg
const heroFiles = import.meta.glob(
  "../assets/jewellery-{left,right}.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" }
);
const heroImage = (side) =>
  Object.entries(heroFiles).find(([path]) =>
    path.includes(`jewellery-${side}.`)
  )?.[1] || jewelleryHero;

const motionCss = `
html:has(#jewellery-catalogue) { scroll-behavior: smooth; }

@keyframes jewellery-rise {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes jewellery-unveil {
  from { clip-path: inset(100% 0 0 0); }
  to { clip-path: inset(0 0 0 0); }
}
@keyframes jewellery-drift {
  from { transform: scale(1); }
  to { transform: scale(1.09); }
}

.jewellery-rise { animation: jewellery-rise .8s ease both; }
.jewellery-unveil { animation: jewellery-unveil 1.3s cubic-bezier(.22,1,.36,1) both; }
.jewellery-drift { animation: jewellery-drift 14s ease-in-out infinite alternate; }

@media (prefers-reduced-motion: reduce) {
  .jewellery-rise, .jewellery-unveil, .jewellery-drift { animation: none; }
}
`;

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function formatType(type) {
  if (!type || type === "All") return type;

  return type
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function sortProducts(items) {
  return [...items].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return (a.displayOrder ?? 999) - (b.displayOrder ?? 999);
  });
}

const imageUrl = (product) =>
  urlFor(product.coverImage).width(700).auto("format").quality(85).url();

export default function GemsJewelleryPage() {
  const { products = [], loading } = useProducts();

  const [activeType, setActiveType] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [showAllTypes, setShowAllTypes] = useState(false);

  const jewellery = useMemo(
    () =>
      sortProducts(
        products.filter(
          (p) => p.category === CATEGORY && p.availability === "available"
        )
      ),
    [products]
  );

  const types = useMemo(
    () => [
      "All",
      ...new Set(jewellery.map((p) => p.jewelleryType).filter(Boolean)),
    ],
    [jewellery]
  );

  const featured = jewellery.filter((p) => p.featured === true).slice(0, 4);

  const displayed = useMemo(() => {
    const result = jewellery.filter(
      (p) => activeType === "All" || p.jewelleryType === activeType
    );

    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "order") {
      result.sort(
        (a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999)
      );
    }
    return result;
  }, [jewellery, activeType, sortBy]);

  const handleEnquiry = (product) => {
    const phone = (WHATSAPP_NUMBER || "").replace(/\D/g, "");

    if (!phone) {
      alert("WhatsApp number is not configured.");
      return;
    }

    const message = `Hello Vibgyor Equator, I'm interested in ${product.name}. Could you please share more details?`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const shownTypes = showAllTypes ? types : types.slice(0, 4);
  const grid = "grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-4 md:gap-x-5";

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F1E3]">
      <style>{motionCss}</style>

      {/* HERO */}
      <section className="bg-[#F5DABF] px-[5%] py-10 lg:py-14">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 items-center gap-x-4 gap-y-9 lg:grid-cols-[0.85fr_1.15fr_1fr] lg:gap-x-12">
          {/* Text */}
          <div className="jewellery-rise col-span-2 text-center lg:order-2 lg:col-span-1">
            <h1
              className={`${HEADING} text-[clamp(2.5rem,4.6vw,4.75rem)] leading-[1.15] text-[#0F3D3A]`}
            >
              Beauty in every <span className="text-[#6C151E]">detail.</span>
            </h1>

            <p
              className={`${BODY} mx-auto mt-5 max-w-sm text-sm max-sm:text-[15px] leading-7 text-[#0F3D3A]/75`}
            >
              Thoughtfully chosen gems and jewellery, each piece with a
              character of its own.
            </p>

            <a
              href="#jewellery-catalogue"
              className={`${BODY} mt-7 inline-flex items-center gap-3 bg-[#6C151E] px-7 py-4 text-xs max-sm:text-[13px] font-medium text-[#F5DABF] transition-colors hover:bg-[#0F3D3A]`}
            >
              Explore collection <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Left frame */}
          <div className="jewellery-unveil self-end lg:order-1 lg:mb-4">
            <div className="aspect-[4/5] overflow-hidden rounded-b-[999px]">
              <img
                src={heroImage("left")}
                alt="Jewellery detail"
                className="jewellery-drift h-full w-full object-cover object-left"
              />
            </div>
          </div>

          {/* Right arch */}
          <div
            className="jewellery-unveil lg:order-3"
            style={{ animationDelay: "200ms" }}
          >
            <div className="rounded-t-[999px] border border-[#6C151E]/40 p-2 lg:p-3">
              <div className="aspect-[3/4] overflow-hidden rounded-t-[999px]">
                <img
                  src={heroImage("right")}
                  alt="Vibgyor Equator jewellery collection"
                  className="jewellery-drift h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED PIECES */}
      {(loading || featured.length > 0) && (
        <section className="bg-[#F1E8D9] px-[5%] py-10">
          <div className="mx-auto max-w-[1040px]">
            <h2
              className={`${HEADING} mb-6 text-2xl font-semibold text-[#0F3D3A] md:text-3xl`}
            >
              Selected pieces
            </h2>

            <div className={grid}>
              {loading ? (
                <Skeletons count={4} />
              ) : (
                featured.map((product) => (
                  <ProductCard
                    key={product._id || product.name}
                    product={product}
                    onEnquire={handleEnquiry}
                  />
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* COMPLETE COLLECTION */}
      <section id="jewellery-catalogue" className="scroll-mt-24 px-[5%] py-10">
        <div className="mx-auto max-w-[1040px]">
          <h2
            className={`${HEADING} mb-5 text-center text-2xl font-semibold text-[#0F3D3A] md:text-3xl`}
          >
            The collection
          </h2>

          <div className="mb-5 flex flex-wrap items-center justify-center gap-2 border-y border-[#0F3D3A]/15 py-4">
            {shownTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setActiveType(type)}
                aria-pressed={activeType === type}
                className={`${BODY}  border px-4 py-2 text-xs max-sm:text-[13px] font-medium transition-colors ${
                  activeType === type
                    ? "border-[#0F3D3A] bg-[#0F3D3A] text-[#F5DABF]"
                    : "border-[#0F3D3A]/25 text-[#0F3D3A] hover:border-[#6C151E]"
                }`}
              >
                {formatType(type)}
              </button>
            ))}

            {types.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllTypes((v) => !v)}
                aria-expanded={showAllTypes}
                aria-label={showAllTypes ? "Show fewer types" : "Show more types"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6C151E]/50 text-[#6C151E]"
              >
                <Plus size={16} className={showAllTypes ? "rotate-45" : ""} />
              </button>
            )}
          </div>

          <div className="mb-5 flex items-center justify-between">
            <p className={`${BODY} text-xs max-sm:text-[13px] text-[#0F3D3A]/70`}>
              {displayed.length} pieces
            </p>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort jewellery"
                className={`${BODY} appearance-none border border-[#0F3D3A]/20 bg-transparent py-2 pl-3 pr-8 text-xs max-sm:text-[13px] text-[#0F3D3A]`}
              >
                <option value="featured">Featured</option>
                <option value="order">Collection order</option>
                <option value="name">Name: A to Z</option>
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#0F3D3A]"
              />
            </div>
          </div>

          {loading ? (
            <div className={grid}>
              <Skeletons count={8} />
            </div>
          ) : displayed.length > 0 ? (
            <div key={`${activeType}-${sortBy}`} className={grid}>
              {displayed.map((product, index) => (
                <Reveal
                  key={product._id || product.name}
                  delay={(index % 4) * 70}
                >
                  <ProductCard product={product} onEnquire={handleEnquiry} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p
              className={`${BODY} py-14 text-center text-sm max-sm:text-[15px] text-[#0F3D3A]/70`}
            >
              There are no available pieces right now. Please check back soon.
            </p>
          )}
        </div>
      </section>

      <ClosingCta />
      <Footer />
    </main>
  );
}

function ProductCard({ product, onEnquire }) {
  return (
    <article className="group flex h-full min-w-0 flex-col">
      <div className="aspect-[4/5] overflow-hidden">
        {product.coverImage && (
          <img
            src={imageUrl(product)}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>

      <h3
        className={`${HEADING} mt-3 text-sm max-sm:text-[15px] font-semibold leading-6 text-[#0F3D3A]`}
      >
        {product.name}
      </h3>

      <p className={`${BODY} mb-3 mt-1 flex-1 text-xs max-sm:text-[13px] text-[#6C151E]`}>
        {formatType(product.jewelleryType) || "Fine Jewellery"}
      </p>

      <button
        type="button"
        onClick={() => onEnquire(product)}
        className={`${BODY} inline-flex w-full items-center justify-center gap-2 border border-[#0F3D3A] px-2 py-2.5 text-xs max-sm:text-[13px] font-semibold text-[#0F3D3A] transition-colors hover:bg-[#0F3D3A] hover:text-[#F5DABF]`}
      >
        Enquire Now <ArrowUpRight size={14} />
      </button>
    </article>
  );
}

function Skeletons({ count }) {
  return Array.from({ length: count }, (_, i) => (
    <div key={i} className="animate-pulse">
      <div className="aspect-[4/5] bg-[#0F3D3A]/10" />
      <div className="mt-3 h-4 w-3/4 bg-[#0F3D3A]/10" />
    </div>
  ));
}