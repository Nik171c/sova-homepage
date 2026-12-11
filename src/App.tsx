import { useEffect, useState } from "react";

import Header from "./components/layout/header";
import BedroomShowcase from "./sections/home/bedroom-showcase";
import HeroSection from "./sections/home/hero-section";
import HospitalityCards from "./sections/home/hospitality-cards";
import BeddingCarousel from "./sections/home/bedding-showcase";
import CustomMadeBedding from "./sections/home/custom-made-bedding";
import MaterialsSection from "./sections/home/materials-section";
import MaterialsDetails from "./sections/home/materials-details";
import AuraBeliefs from "./sections/home/aura-beliefs";
import Testimonials from "./sections/home/testimonials";
import SampleBanner from "./sections/home/sample-banner";
import BeddingCatalogPage from "./pages/bedding-catalog-page";
import Footer from "./components/layout/footer";
import ProductDetail from "./pages/product-detail";

function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handleNavigation = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener("popstate", handleNavigation);

    return () => {
      window.removeEventListener("popstate", handleNavigation);
    };
  }, []);

  if (pathname === "/materials") {
    return (
      <>
        <Header />
        <MaterialsDetails />
      </>
    );
  }

  if (pathname === "/collections/bedding") {
    return (
      <>
        <Header variant="catalog" />
        <BeddingCatalogPage />
        <Footer />
      </>
    );
  }

  // BEDDING COLLECTION CATALOG
  if (pathname === "/collections/bedding") {
    return (
      <>
        <Header variant="catalog" />
        <BeddingCatalogPage />
        <Footer />
      </>
    );
  }

  // ALL PRODUCT DETAIL PAGES
  if (pathname.startsWith("/products/")) {
    const productSlug = pathname.split("/").filter(Boolean).pop() || "";

    return <ProductDetail productSlug={productSlug} />;
  }

  // HOME PAGE
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <HospitalityCards />
        <BeddingCarousel />
        <BedroomShowcase />
        <CustomMadeBedding />
        <MaterialsSection />
        <AuraBeliefs />
        <Testimonials />
        <SampleBanner />
      </main>

      <Footer />
    </>
  );
}

export default App;
