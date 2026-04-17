import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { getOrCreateVendor } from "@/services/vendorService";
import { useAuth } from "@/hooks/useAuth";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  template_fields: any;
}

export default function CreateService() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    total_inventory: "",
    available_inventory: "",
    category_id: "",
    service_details: {} as Record<string, any>
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const { data } = await supabase
      .from("service_categories")
      .select("*")
      .order("name");
    
    if (data) setCategories(data);
  };

  const handleCategoryChange = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    setSelectedCategory(category || null);
    setFormData(prev => ({ ...prev, category_id: categoryId, service_details: {} }));
  };

  const handleTemplateFieldChange = (fieldName: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      service_details: { ...prev.service_details, [fieldName]: value }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const vendor = await getOrCreateVendor(user.id);
      if (!vendor) {
        alert("Unable to create vendor profile");
        setLoading(false);
        return;
      }

      const inventory = parseInt(formData.total_inventory) || 0;

      const { error } = await supabase.from("services").insert({
        vendor_id: vendor.id,
        category_id: formData.category_id,
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        total_inventory: inventory,
        available_inventory: inventory,
        service_details: formData.service_details,
        status: "pending"
      });

      if (error) throw error;

      router.push("/vendor/dashboard");
    } catch (error) {
      console.error("Error creating service:", error);
      alert("Failed to create service. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const renderTemplateFields = () => {
    if (!selectedCategory?.template_fields) return null;

    const fields = selectedCategory.template_fields as Record<string, any>;
    
    return Object.entries(fields).map(([fieldName, fieldConfig]: [string, any]) => {
      const label = fieldName.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
      
      if (fieldConfig.type === "string") {
        return (
          <div key={fieldName}>
            <Label>{label}</Label>
            <Input
              value={formData.service_details[fieldName] || ""}
              onChange={(e) => handleTemplateFieldChange(fieldName, e.target.value)}
              placeholder={`Enter ${label.toLowerCase()}`}
            />
          </div>
        );
      }
      
      if (fieldConfig.type === "number") {
        return (
          <div key={fieldName}>
            <Label>{label}</Label>
            <Input
              type="number"
              value={formData.service_details[fieldName] || ""}
              onChange={(e) => handleTemplateFieldChange(fieldName, e.target.value)}
              placeholder={`Enter ${label.toLowerCase()}`}
            />
          </div>
        );
      }
      
      if (fieldConfig.type === "date") {
        return (
          <div key={fieldName}>
            <Label>{label}</Label>
            <Input
              type="date"
              value={formData.service_details[fieldName] || ""}
              onChange={(e) => handleTemplateFieldChange(fieldName, e.target.value)}
            />
          </div>
        );
      }
      
      if (fieldConfig.type === "array" && fieldConfig.items?.enum) {
        return (
          <div key={fieldName}>
            <Label>{label}</Label>
            <Select
              value={formData.service_details[fieldName] || ""}
              onValueChange={(value) => handleTemplateFieldChange(fieldName, value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select ${label.toLowerCase()}`} />
              </SelectTrigger>
              <SelectContent>
                {fieldConfig.items.enum.map((option: string) => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );
      }

      return null;
    });
  };

  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <SEO title="Create Service - MavensFLY" />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-gray-50 py-8">
          <div className="container max-w-4xl">
            <div className="mb-6">
              <Link href="/vendor/dashboard">
                <Button variant="ghost" className="mb-4">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-3xl font-bold text-brand-primary mb-2">Create New Service</h1>
              <p className="text-gray-600">Fill in the details to list your service on MavensFLY</p>
            </div>

            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Category Selection */}
                <div>
                  <Label>Service Category *</Label>
                  <Select
                    value={formData.category_id}
                    onValueChange={handleCategoryChange}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Basic Information */}
                <div>
                  <Label>Service Title *</Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Economy Umrah Package - 14 Days"
                    required
                  />
                </div>

                <div>
                  <Label>Description *</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe your service in detail..."
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Price (USD) *</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div>
                    <Label>Total Inventory *</Label>
                    <Input
                      type="number"
                      value={formData.total_inventory}
                      onChange={(e) => setFormData(prev => ({ 
                        ...prev, 
                        total_inventory: e.target.value,
                        available_inventory: e.target.value
                      }))}
                      placeholder="e.g., 50 seats"
                      required
                    />
                  </div>
                </div>

                {/* Category-Specific Template Fields */}
                {selectedCategory && (
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold text-brand-primary mb-4">
                      {selectedCategory.name} Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {renderTemplateFields()}
                    </div>
                  </div>
                )}

                {/* Submit Buttons */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <Link href="/vendor/dashboard">
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </Link>
                  <Button 
                    type="submit" 
                    className="gradient-brand text-white"
                    disabled={loading}
                  >
                    {loading ? (
                      "Creating..."
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Create Service
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}