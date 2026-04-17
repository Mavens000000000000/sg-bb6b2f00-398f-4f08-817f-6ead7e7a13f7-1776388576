import { Button } from "@/components/ui/button";
import { Search, Calendar, Users } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="gradient-brand text-white py-20">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Your Gateway to Exceptional Travel Experiences
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Discover verified flights, Umrah packages, hotels, and tours from trusted providers
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <Search className="h-5 w-5 text-brand-primary flex-shrink-0" />
                <div className="text-left flex-1">
                  <div className="text-xs text-gray-500 font-medium">What</div>
                  <input 
                    type="text" 
                    placeholder="Search services..." 
                    className="w-full text-gray-800 font-medium outline-none bg-transparent"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <Calendar className="h-5 w-5 text-brand-primary flex-shrink-0" />
                <div className="text-left flex-1">
                  <div className="text-xs text-gray-500 font-medium">When</div>
                  <input 
                    type="text" 
                    placeholder="Select dates" 
                    className="w-full text-gray-800 font-medium outline-none bg-transparent"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <Users className="h-5 w-5 text-brand-primary flex-shrink-0" />
                <div className="text-left flex-1">
                  <div className="text-xs text-gray-500 font-medium">Who</div>
                  <input 
                    type="text" 
                    placeholder="Travelers" 
                    className="w-full text-gray-800 font-medium outline-none bg-transparent"
                  />
                </div>
              </div>
            </div>

            <Link href="/services">
              <Button className="w-full mt-4 gradient-brand text-white py-6 text-lg font-semibold hover:opacity-90 transition-opacity">
                Search Services
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/80">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="font-medium">Verified Vendors</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="font-medium">Secure Payments</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="font-medium">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}