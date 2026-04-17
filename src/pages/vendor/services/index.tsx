import { useEffect, useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Plus, Edit, Trash2, Search, Package } from "lucide-react";
import Link from "next/link";

interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  inventory_total: number;
  inventory_remaining: number;
  status: string;
  category: { name: string };
  created_at: string;
}

export default function VendorServices() {
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    if (user) loadServices();
  }, [user]);

  useEffect(() => {
    filterServices();
  }, [searchQuery, statusFilter, services]);

  const loadServices = async () => {
    if (!user) return;

    try {
      const { data: vendor } = await supabase
        .from("vendors")
        .select("id")
        .eq("user_id", user.id)
        .single();

      if (!vendor) return;

      const { data } = await supabase
        .from("services")
        .select(`
          *,
          category:service_categories(name)
        `)
        .eq("vendor_id", vendor.id)
        .order("created_at", { ascending: false });

      if (data) {
        setServices(data as any);
        setFilteredServices(data as any);
      }
    } catch (error) {
      console.error("Error loading services:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterServices = () => {
    let filtered = [...services];

    if (searchQuery) {
      filtered = filtered.filter(s => 
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(s => s.status === statusFilter);
    }

    setFilteredServices(filtered);
  };

  const handleDelete = async (serviceId: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;

    try {
      const { error } = await supabase
        .from("services")
        .delete()
        .eq("id", serviceId);

      if (error) throw error;
      
      setServices(prev => prev.filter(s => s.id !== serviceId));
    } catch (error) {
      console.error("Error deleting service:", error);
      alert("Failed to delete service");
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      active: "bg-green-100 text-green-700",
      pending: "bg-yellow-100 text-yellow-700",
      inactive: "bg-gray-100 text-gray-700",
      rejected: "bg-red-100 text-red-700"
    };

    return (
      <Badge className={variants[status] || variants.pending}>
        {status}
      </Badge>
    );
  };

  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <SEO title="My Services - MavensFLY" />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-gray-50 py-8">
          <div className="container">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-brand-primary mb-2">My Services</h1>
                <p className="text-gray-600">Manage all your listed services</p>
              </div>
              <Link href="/vendor/services/create">
                <Button className="gradient-brand text-white">
                  <Plus className="h-5 w-5 mr-2" />
                  Create Service
                </Button>
              </Link>
            </div>

            {/* Filters */}
            <Card className="p-4 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>

            {/* Services List */}
            {loading ? (
              <Card className="p-12">
                <div className="text-center text-gray-500">Loading services...</div>
              </Card>
            ) : filteredServices.length === 0 ? (
              <Card className="p-12">
                <div className="text-center">
                  <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    {services.length === 0 ? "No services yet" : "No matching services"}
                  </h3>
                  <p className="text-gray-500 mb-6">
                    {services.length === 0 
                      ? "Create your first service to get started" 
                      : "Try adjusting your filters"}
                  </p>
                  {services.length === 0 && (
                    <Link href="/vendor/services/create">
                      <Button className="gradient-brand text-white">
                        <Plus className="h-5 w-5 mr-2" />
                        Create Service
                      </Button>
                    </Link>
                  )}
                </div>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredServices.map((service) => (
                  <Card key={service.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-brand-primary">{service.title}</h3>
                          {getStatusBadge(service.status)}
                        </div>
                        <p className="text-gray-600 mb-4 line-clamp-2">{service.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Category:</span>
                            <span className="ml-2 font-medium">{service.category.name}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Price:</span>
                            <span className="ml-2 font-medium">${service.price}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Inventory:</span>
                            <span className="ml-2 font-medium">
                              {service.inventory_remaining} / {service.inventory_total} remaining
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Link href={`/vendor/services/${service.id}`}>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleDelete(service.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}