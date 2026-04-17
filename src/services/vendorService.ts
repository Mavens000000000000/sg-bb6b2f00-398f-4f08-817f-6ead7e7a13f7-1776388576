import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type Vendor = Database["public"]["Tables"]["vendors"]["Row"];
type VendorInsert = Database["public"]["Tables"]["vendors"]["Insert"];

export async function getOrCreateVendor(userId: string): Promise<Vendor | null> {
  try {
    // Check if vendor exists
    const { data: existingVendor } = await supabase
      .from("vendors")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (existingVendor) return existingVendor;

    // Get user profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (!profile) return null;

    // Create vendor record
    const vendorData: VendorInsert = {
      user_id: userId,
      business_name: profile.full_name || "New Vendor",
      is_verified: false,
      verification_status: "pending"
    };

    const { data: newVendor, error } = await supabase
      .from("vendors")
      .insert(vendorData)
      .select()
      .single();

    if (error) {
      console.error("Error creating vendor:", error);
      return null;
    }

    return newVendor;
  } catch (error) {
    console.error("Error in getOrCreateVendor:", error);
    return null;
  }
}

export async function updateVendor(vendorId: string, updates: Partial<Vendor>) {
  const { data, error } = await supabase
    .from("vendors")
    .update(updates)
    .eq("id", vendorId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getVendorStats(vendorId: string) {
  try {
    // Get services
    const { data: services } = await supabase
      .from("services")
      .select("id, price")
      .eq("vendor_id", vendorId);

    const serviceIds = services?.map(s => s.id) || [];

    // Get bookings
    const { data: bookings } = await supabase
      .from("bookings")
      .select("total_amount, status")
      .in("service_id", serviceIds);

    // Get reviews
    const { data: reviews } = await supabase
      .from("reviews")
      .select("rating")
      .in("service_id", serviceIds);

    const confirmedBookings = bookings?.filter(b => b.status === "confirmed") || [];
    const totalRevenue = confirmedBookings.reduce((sum, b) => sum + (b.total_amount || 0), 0);
    const avgRating = reviews && reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

    return {
      totalServices: services?.length || 0,
      activeBookings: confirmedBookings.length,
      totalRevenue,
      averageRating: avgRating
    };
  } catch (error) {
    console.error("Error getting vendor stats:", error);
    return {
      totalServices: 0,
      activeBookings: 0,
      totalRevenue: 0,
      averageRating: 0
    };
  }
}