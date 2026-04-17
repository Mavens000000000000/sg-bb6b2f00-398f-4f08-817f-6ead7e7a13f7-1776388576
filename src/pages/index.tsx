import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ServiceCategories } from "@/components/ServiceCategories";
import { TrustSection } from "@/components/TrustSection";
import { SEO } from "@/components/SEO";

export default function Home() {
  return (
    <>
      <SEO 
        title="MavensFLY Travel & Tours - Your Trusted Travel Marketplace"
        description="Discover verified flights, Umrah packages, hotels, tours, and more from trusted providers. Book with confidence on MavensFLY."
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <ServiceCategories />
          <TrustSection />
        </main>
        <Footer />
      </div>
    </>
  );
}