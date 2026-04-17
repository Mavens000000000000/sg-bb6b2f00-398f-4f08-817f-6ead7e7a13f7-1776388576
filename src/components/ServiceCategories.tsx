import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Plane, Moon, Building, Car, FileText, Globe } from "lucide-react";

const categories = [
  {
    name: "Flights",
    slug: "flights",
    icon: Plane,
    description: "Group & individual bookings",
    color: "from-blue-500 to-blue-600"
  },
  {
    name: "Umrah & Hajj",
    slug: "umrah-hajj",
    icon: Moon,
    description: "Complete packages",
    color: "from-emerald-500 to-emerald-600"
  },
  {
    name: "Hotels",
    slug: "hotels",
    icon: Building,
    description: "Worldwide accommodations",
    color: "from-purple-500 to-purple-600"
  },
  {
    name: "Transport",
    slug: "transport",
    icon: Car,
    description: "Ground services",
    color: "from-orange-500 to-orange-600"
  },
  {
    name: "Visa Services",
    slug: "visa-services",
    icon: FileText,
    description: "Processing & assistance",
    color: "from-pink-500 to-pink-600"
  },
  {
    name: "Tours",
    slug: "international-tours",
    icon: Globe,
    description: "International packages",
    color: "from-teal-500 to-teal-600"
  }
];

export function ServiceCategories() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brand-primary">
            Explore Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse through our carefully curated categories and find the perfect service for your travel needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.slug} href={`/services/${category.slug}`}>
              <Card className="p-6 card-hover cursor-pointer h-full border-2 border-transparent hover:border-brand-primary/20">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                  <category.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-brand-primary">
                  {category.name}
                </h3>
                <p className="text-gray-600">
                  {category.description}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}