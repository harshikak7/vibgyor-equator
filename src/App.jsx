
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import CollectionPage from "./pages/CollectionPage.jsx";

import CoinsPage from "./pages/CoinsPage.jsx";
// import CountryCoinsPage from "./pages/CountryCoinsPage.jsx";

import GemsJewelleryPage from "./pages/GemsJewelleryPage.jsx";
import AntiquesPage from "./pages/AntiquesPage.jsx";

import ContactPage from "./pages/ContactPage.jsx";
import StampsPage from "./pages/StampsPage.jsx";
function PlaceholderPage({ title, description }) {
  return (
    <main className="min-h-[65vh] bg-[#F5DABF] px-[7%] py-24 text-center">
      <p className="mb-5 text-[10px] max-sm:text-[12px] tracking-[0.2em] text-[#6C151E]">
        VIBGYOR EQUATOR
      </p>

      <h1 className="mb-5 font-['Cinzel'] text-5xl text-[#0F3D3A]">
        {title}
      </h1>

      <p className="mx-auto max-w-lg font-['Plus_Jakarta_Sans'] text-sm max-sm:text-[15px] leading-7 text-[#43534B]">
        {description}
      </p>
    </main>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />

      {/* Shared Navbar */}
      <Header />

      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Coins landing page */}
        <Route
          path="/rare-finds/coins"
          element={<CoinsPage />}
        />

        {/* Individual country coins page */}
        {/* <Route
          path="/rare-finds/coins/:country"
          element={<CountryCoinsPage />}
        /> */}

        {/* Other collection pages */}
        <Route
          path="/rare-finds/:category"
          element={<CollectionPage />}
        />

          <Route path="/rare-finds/stamps" element={<StampsPage />} />
        {/* Gems & Jewellery */}
        <Route
          path="/gems-jewellery"
          element={<GemsJewelleryPage />}
        />

        {/* Antiques */}
        <Route path="/antiques" element={<AntiquesPage />} />

        {/* Contact */}
        <Route path="/contact" element={<ContactPage />} />

        {/* 404 */}
        <Route
          path="*"
          element={
            <PlaceholderPage
              title="Page not found"
              description="The page you're looking for doesn't exist."
            />
          }
        />
      </Routes>
    </>
  );
}
