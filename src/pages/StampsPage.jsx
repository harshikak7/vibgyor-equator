import React, { useMemo, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { urlFor } from "../lib/imageUrl";
import ClosingCta from "../components/ClosingCta";
import Footer from "../components/Footer";

const HEADING = "font-['Cinzel']";
const BODY = "font-['Plus_Jakarta_Sans']";
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;

// Replace with your Google Drive folder link (sharing: "Anyone with the link")
const DRIVE_LINK = "https://drive.google.com/drive/folders/YOUR_FOLDER_ID";

// Number of stamps shown before the "View more" button
const VISIBLE_STAMPS = 4;

// Hero images: add files named hero-stamp-1, hero-stamp-2, hero-stamp-3
// (jpg, jpeg, png or webp) to src/assets
const heroFiles = import.meta.glob(
  "../assets/hero-stamp-*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);

const findHeroImage = (number) =>
  Object.entries(heroFiles).find(([path]) =>
    path.includes(`hero-stamp-${number}.`),
  )?.[1];

// Order: left, right, front (centre)
const HERO_SLOTS = [
  { number: 1, position: "left-[4%] top-[12%] z-10 w-[36%] -rotate-[8deg]" },
  { number: 2, position: "right-[4%] top-[15%] z-10 w-[36%] rotate-[8deg]" },
  {
    number: 3,
    position: "left-[27%] top-[24%] z-20 w-[46%] -rotate-2",
  },
];

function openWhatsApp(message) {
  const phone = (WHATSAPP_NUMBER || "").replace(/\D/g, "");

  if (!phone) {
    alert("WhatsApp number is not configured.");
    return;
  }

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

function getImage(product, width = 800) {
  if (!product?.coverImage) return "";

  return urlFor(product.coverImage)
    .width(width)
    .auto("format")
    .quality(85)
    .url();
}

function sortProducts(items) {
  return [...items].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return (a.displayOrder ?? 999) - (b.displayOrder ?? 999);
  });
}

// Cream paper with a perforated edge. edgeClass matches the section background.
function StampFrame({ src, alt, edgeClass, imgClass = "", placeholder }) {
  return (
    <div
      className={`border-[6px] border-dotted bg-[#F7F1E3] p-2 shadow-2xl ${edgeClass}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`block h-auto w-full object-contain ${imgClass}`}
        />
      ) : (
        <div
          className={`${BODY} flex aspect-[4/5] items-center justify-center bg-[#EAE4D8] p-2 text-center text-[10px] max-sm:text-[12px] text-[#0F3D3A]/60`}
        >
          {placeholder}
        </div>
      )}
    </div>
  );
}

function StampCard({ product }) {
  return (
    <article className="group flex min-w-0 flex-col">
      <div className="aspect-square p-3 sm:p-4">
        <img
          src={getImage(product)}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h3
        className={`${HEADING} mt-3 flex-1 text-xs max-sm:text-[13px] font-medium leading-6 text-[#0F3D3A] sm:text-sm`}
      >
        {product.name}
      </h3>

      <button
        type="button"
        onClick={() =>
          openWhatsApp(
            `Hello Vibgyor Equator, I'm interested in the stamp "${product.name}". Could you please share more details?`,
          )
        }
        className={`${BODY} mt-3 inline-flex items-center gap-2 self-start border border-[#0F3D3A] px-3 py-2 text-[9px] max-sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F3D3A] transition-colors duration-300 hover:bg-[#0F3D3A] hover:text-[#F5DABF] sm:px-4 sm:text-[10px]`}
      >
        Enquire Now
        <ArrowUpRight size={14} />
      </button>
    </article>
  );
}

function ProductSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="animate-pulse">
          <div className="aspect-square bg-[#0F3D3A]/10" />
          <div className="mt-4 h-3 w-3/4 bg-[#0F3D3A]/10" />
          <div className="mt-3 h-8 w-28 bg-[#0F3D3A]/10" />
        </div>
      ))}
    </div>
  );
}

export default function StampsPage() {
  const { products = [], loading, error } = useProducts();
  const [activeHeroStamp, setActiveHeroStamp] = useState(3);

  const stamps = useMemo(
    () =>
      sortProducts(
        products.filter(
          (product) =>
            product.category === "stamps" &&
            product.availability === "available",
        ),
      ),
    [products],
  );

  const visibleStamps = stamps.slice(0, VISIBLE_STAMPS);
  const historyStamps = stamps.slice(0, 2);

  const scrollToCollection = () => {
    document.getElementById("stamp-collection")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F1E3]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0F3D3A] px-[5%] py-9 text-[#F7F1E3] md:py-12">
        <div className="mx-auto max-w-[1300px]">
          {/* HERO CONTENT */}
          <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
            {/* TEXT */}
            <div className="order-2 md:order-1">
              <p
                className={`${BODY} mb-3 text-[9px] max-sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5DABF]`}
              >
                Small pieces. Remarkable stories.
              </p>

              <h1
                className={`${HEADING} text-[clamp(2.5rem,5.5vw,5rem)] font-medium leading-[1.12]`}
              >
                Postage
                <br />
                <span className="italic text-[#F5DABF]">stamps.</span>
              </h1>

              <p
                className={`${BODY} mt-4 max-w-md text-[11px] max-sm:text-[13px] leading-7 text-white/70`}
              >
                Miniature expressions of history, culture and art. Explore
                stamps that have travelled across the world, carrying stories
                far beyond their borders.
              </p>

              <button
                type="button"
                onClick={scrollToCollection}
                className={`${BODY} mt-6 inline-flex items-center gap-3 border border-[#F5DABF]/70 px-5 py-3 text-[9px] max-sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F5DABF] transition-all duration-300 hover:bg-[#F5DABF] hover:text-[#0F3D3A]`}
              >
                Explore collection
                <ArrowDown size={14} />
              </button>
            </div>

            {/* STAMP COLLAGE */}
            <div className="order-1 mx-auto w-full max-w-[620px] md:order-2">
              <div className="relative my-3 h-[320px] sm:h-[440px] lg:h-[500px]">
                {HERO_SLOTS.map(({ number, position }) => {
                  const isActive = activeHeroStamp === number;

                  return (
                    <div
                      key={number}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isActive}
                      aria-label={`Bring postage stamp ${number} to front`}
                      onClick={() => setActiveHeroStamp(number)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveHeroStamp(number);
                        }
                      }}
                      className={`absolute cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DABF] ${position} ${
                        isActive ? "z-30 scale-105" : "hover:scale-[1.02]"
                      }`}
                    >
                      <StampFrame
                        src={findHeroImage(number)}
                        alt={`Featured postage stamp ${number}`}
                        edgeClass="border-[#0F3D3A]"
                        imgClass="max-h-[220px] sm:max-h-[310px] lg:max-h-[350px]"
                        placeholder={`Add hero-stamp-${number} to src/assets`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section
        id="stamp-collection"
        className="scroll-mt-24 bg-[#F7F1E3] px-[6%] py-10 md:py-14"
      >
        <div className="mx-auto max-w-[1400px]">
          {/* COLLECTION HEADER */}
          <div className="mb-7">
            <p
              className={`${BODY} mb-2 text-[9px] max-sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6C151E]`}
            >
              Explore
            </p>

            <h2
              className={`${HEADING} text-2xl font-semibold text-[#0F3D3A] md:text-4xl`}
            >
              The collection
            </h2>
          </div>

          {/* PRODUCTS */}
          {error ? (
            <p className={`${BODY} py-10 text-xs max-sm:text-[13px] text-[#6C151E]`}>
              We couldn't load the stamp collection. Please check your Sanity
              connection and product data.
            </p>
          ) : loading ? (
            <ProductSkeleton />
          ) : stamps.length > 0 ? (
            <div className="flex flex-col gap-7 lg:flex-row lg:items-center">
              <div className="grid flex-1 grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
                {visibleStamps.map((product) => (
                  <StampCard
                    key={product._id || product.name}
                    product={product}
                  />
                ))}
              </div>

              <a
                href={DRIVE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BODY} inline-flex shrink-0 items-center gap-3 self-center border border-[#0F3D3A] px-5 py-3 text-[10px] max-sm:text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0F3D3A] transition-colors duration-300 hover:bg-[#0F3D3A] hover:text-[#F5DABF]`}
              >
                View more
                <ArrowUpRight size={15} />
              </a>
            </div>
          ) : (
            <div className="py-12 text-center">
              <h3 className={`${HEADING} text-xl text-[#0F3D3A]`}>
                New pieces coming soon
              </h3>

              <p className={`${BODY} mt-3 text-xs max-sm:text-[13px] text-[#0F3D3A]/60`}>
                Our stamp collection will be updated soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* HISTORY */}
      <section className="bg-[#F1E8D9] px-[6%] py-9 md:py-12">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
          {/* HISTORY TEXT */}
          <div>
            <p
              className={`${BODY} mb-3 text-[9px] max-sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6C151E]`}
            >
              A little story
            </p>

            <h2
              className={`${HEADING} text-[clamp(2.3rem,4.5vw,4.3rem)] font-medium leading-[1.15] text-[#0F3D3A]`}
            >
              Preserved
              <br />
              <span className="italic text-[#6C151E]">in stamps.</span>
            </h2>

            <p
              className={`${BODY} mt-4 max-w-md text-[11px] max-sm:text-[13px] leading-7 text-[#0F3D3A]/70`}
            >
              Some stories are too timeless to be forgotten. From the poetic
              world of Jayadeva and Geetagovinda to the legendary tales of the
              Mahabharata and Ramayana, Indian postage stamps capture centuries
              of literature, art, mythology and cultural heritage.
            </p>

            <p
              className={`${BODY} mt-3 max-w-md text-[11px] max-sm:text-[13px] leading-7 text-[#0F3D3A]/70`}
            >
              More than postage, these miniature artworks preserve stories,
              traditions and moments of history, bringing India's rich cultural
              legacy into the hands of collectors. Every stamp tells a story.
            </p>
          </div>

          {/* TWO STAMP IMAGES */}
          <div className="mx-auto flex w-full max-w-[500px] items-center justify-center gap-5 sm:gap-8">
            {historyStamps.map((product, index) => (
              <div
                key={product._id || product.name}
                className={`w-[46%] ${
                  index === 0 ? "-rotate-6" : "translate-y-5 rotate-6"
                }`}
              >
                <StampFrame
                  src={getImage(product, 700)}
                  alt={product.name}
                  edgeClass="border-[#F1E8D9]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
      <Footer />
    </main>
  );
}
