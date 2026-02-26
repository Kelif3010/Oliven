import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Index from "./pages/Index";
import OliveOilPage from "./pages/OliveOilPage";
import WinesPage from "./pages/WinesPage";
import SpiritsPage from "./pages/SpiritsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import OurStory from "./pages/OurStory";
import GiftSets from "./pages/GiftSets";
import Recipes from "./pages/Recipes";
import Contact from "./pages/Contact";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import GewuerzePage from "./pages/GewuerzePage";
import NotFound from "./pages/NotFound";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/olivenoel-essig" element={<OliveOilPage />} />
            <Route path="/olivenoel-essig/:id" element={<ProductDetailPage />} />
            <Route path="/weine" element={<WinesPage />} />
            <Route path="/weine/:id" element={<ProductDetailPage />} />
            <Route path="/spirituosen" element={<SpiritsPage />} />
            <Route path="/spirituosen/:id" element={<ProductDetailPage />} />
            <Route path="/unsere-geschichte" element={<OurStory />} />
            <Route path="/geschenksets" element={<GiftSets />} />
            <Route path="/rezepte" element={<Recipes />} />
            <Route path="/kontakt" element={<Contact />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="/gewuerze" element={<GewuerzePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
