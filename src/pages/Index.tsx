import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/site/Navigation";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Fleet from "@/components/site/Fleet";
import HowItWorks from "@/components/site/HowItWorks";
import WhyUs from "@/components/site/WhyUs";
import Location from "@/components/site/Location";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import RequestModal from "@/components/site/RequestModal";
import VehicleDetailModal from "@/components/site/VehicleDetailModal";
import type { Vehicle } from "@/data/vehicles";
import { useReveal } from "@/hooks/useReveal";

const Index = () => {
  const ref = useReveal<HTMLDivElement>();
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(null);
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash?.replace("#", "");
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }, [location]);

  return (
    <div ref={ref} className="bg-ink-900 min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <Fleet
          onRequest={(v) => setActiveVehicle(v)}
          onDetails={(v) => setDetailVehicle(v)}
        />
        <HowItWorks />
        <WhyUs />
        <Location />
        <Contact />
      </main>
      <Footer />
      <RequestModal vehicle={activeVehicle} onClose={() => setActiveVehicle(null)} />
      <VehicleDetailModal
        vehicle={detailVehicle}
        onClose={() => setDetailVehicle(null)}
        onRequest={(v) => setActiveVehicle(v)}
      />
    </div>
  );
};

export default Index;
