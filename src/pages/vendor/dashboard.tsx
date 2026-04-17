import { useEffect, useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Package, DollarSign, Star, TrendingUp } from "lucide-react";
import Link from "next/link";

interface DashboardStats {
  totalServices: number;
  activeBookings: number;
  totalRevenue: number;
  averageRating: number;
}

export default function VendorDashboard() {
  const { user, profile } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalServices: 0,
    activeBookings: 0,
    totalRevenue: 0,
    averageRating: 0
  });
  const [recentServices, setRecentServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const loadDashboard = async () => {
      try {
        // Get vendor record
        const { data: vendor } = await supabase
          .from("vendors")
          .select("id")
          .eq("user_id", user.id)
          .single();

        if (!vendor) {
          setLoading(false);
          return;
        }

        // Get services count
        const { data: services } = await supabase
          .from("services")
          .select("*")
          .eq("vendor_id", vendor.id);

        // Get bookings count
        const { data: bookings } = await supabase
          .from("bookings")
          .select("*")
          .in("service_id", (services || []).map(s => s.id))
          .eq("status", "confirmed");

        // Calculate total revenue (sum of confirmed bookings)
        const revenue = bookings?.reduce((sum, b) => sum + (b.total_amount || 0), 0) || 0;

        // Get average rating
        const { data: reviews } = await supabase
          .from("reviews")
          .select("rating")
          .in("service_id", (services || []).map(s => s.id));

        const avgRating = reviews && reviews.length > 0
          ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          : 0;

        setStats({
          totalServices: services?.length || 0,
          activeBookings: bookings?.length || 0,
          totalRevenue: revenue,
          averageRating: avgRating
        });

        setRecentServices(services?.slice(0, 5) || []);
      } catch (error) {
        console.error("Error loading dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [user]);

  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <SEO title="Vendor Dashboard - MavensFLY" />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-gray-50 py-8">
          <div className="container">
            {/* Welcome Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-brand-primary mb-2">
                Welcome back, {profile?.full_name || "Vendor"}!
              </h1>
              <p className="text-gray-600">Manage your services and track performance</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full gradient-brand flex items-center justify-center">
                    <Package className="h-6 w-6 text-white" />
                  </div>
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-brand-primary mb-1">
                  {stats.totalServices}
                </div>
                <div className="text-sm text-gray-600">Total Services</div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <Package className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-brand-primary mb-1">
                  {stats.activeBookings}
                </div>
                <div className="text-sm text-gray-600">Active Bookings</div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-brand-primary mb-1">
                  ${stats.totalRevenue.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Total Revenue</div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                    <Star className="h-6 w-6 text-yellow-600" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-brand-primary mb-1">
                  {stats.averageRating.toFixed(1)}
                </div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="p-6 mb-8">
              <h2 className="text-xl font-bold text-brand-primary mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-4">
                <Link href="/vendor/services/create">
                  <Button className="gradient-brand text-white">
                    <Plus className="h-5 w-5 mr-2" />
                    Create New Service
                  </Button>
                </Link>
                <Link href="/vendor/services">
                  <Button variant="outline">
                    View All Services
                  </Button>
                </Link>
                <Link href="/vendor/bookings">
                  <Button variant="outline">
                    Manage Bookings
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Recent Services */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-brand-primary">Recent Services</h2>
                <Link href="/vendor/services">
                  <Button variant="ghost" className="text-brand-primary">
                    View All
                  </Button>
                </Link>
              </div>

              {loading ? (
                <div className="text-center py-8 text-gray-500">Loading...</div>
              ) : recentServices.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No services yet</h3>
                  <p className="text-gray-500 mb-6">Create your first service to get started</p>
                  <Link href="/vendor/services/create">
                    <Button className="gradient-brand text-white">
                      <Plus className="h-5 w-5 mr-2" />
                      Create Service
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentServices.map((service) => (
                    <div 
                      key={service.id} 
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-brand-primary transition-colors"
                    >
                      <div>
                        <h3 className="font-semibold text-brand-primary">{service.title}</h3>
                        <p className="text-sm text-gray-600">
                          ${service.price} • {service.inventory_total || 0} total inventory
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          service.status === 'active' ? 'bg-green-100 text-green-700' :
                          service.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {service.status}
                        </span>
                        <Link href={`/vendor/services/${service.id}`}>
                          <Button variant="ghost" size="sm">Edit</Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}