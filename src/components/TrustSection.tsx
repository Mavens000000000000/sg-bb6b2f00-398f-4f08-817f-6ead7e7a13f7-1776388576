import { Shield, Star, Users, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

const trustFeatures = [
  {
    icon: Shield,
    title: "Verified Vendors",
    description: "All service providers are thoroughly vetted and verified by our team"
  },
  {
    icon: Star,
    title: "Quality Assured",
    description: "Real reviews from real customers ensure transparency and quality"
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "24/7 customer support to assist you throughout your journey"
  },
  {
    icon: Award,
    title: "Best Prices",
    description: "Competitive pricing with transparent costs and no hidden fees"
  }
];

export function TrustSection() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brand-primary">
            Why Choose MavensFLY?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We prioritize your trust and satisfaction with verified services and transparent operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures.map((feature, index) => (
            <Card key={index} className="p-6 text-center card-hover">
              <div className="w-16 h-16 rounded-full gradient-brand flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-brand-primary">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}