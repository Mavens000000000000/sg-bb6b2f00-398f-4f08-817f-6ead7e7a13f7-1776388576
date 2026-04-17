-- RLS policies for vendors
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vendors can view their own data" ON vendors
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all vendors" ON vendors
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
  );

CREATE POLICY "Users can create vendor profile" ON vendors
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Vendors can update their own data" ON vendors
  FOR UPDATE USING (auth.uid() = user_id);

-- RLS policies for service_categories
ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view active categories" ON service_categories
  FOR SELECT USING (is_active = true OR 
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
  );

CREATE POLICY "Only admins can manage categories" ON service_categories
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
  );

-- RLS policies for services
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view active services" ON services
  FOR SELECT USING (is_active = true OR 
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND 
      (role = 'super_admin' OR id IN (SELECT user_id FROM vendors WHERE vendors.id = services.vendor_id)))
  );

CREATE POLICY "Vendors can create services" ON services
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM vendors WHERE id = vendor_id AND user_id = auth.uid())
  );

CREATE POLICY "Vendors can update their services" ON services
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM vendors WHERE id = vendor_id AND user_id = auth.uid())
  );

CREATE POLICY "Admins can manage all services" ON services
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
  );

-- RLS policies for bookings
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their bookings" ON bookings
  FOR SELECT USING (
    auth.uid() = customer_id OR
    EXISTS (SELECT 1 FROM vendors WHERE id = vendor_id AND user_id = auth.uid()) OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('super_admin', 'agent'))
  );

CREATE POLICY "Authenticated users can create bookings" ON bookings
  FOR INSERT WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Relevant parties can update bookings" ON bookings
  FOR UPDATE USING (
    auth.uid() = customer_id OR
    EXISTS (SELECT 1 FROM vendors WHERE id = vendor_id AND user_id = auth.uid()) OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
  );

-- RLS policies for payments
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view related payments" ON payments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM bookings WHERE id = booking_id AND customer_id = auth.uid()) OR
    EXISTS (SELECT 1 FROM bookings b JOIN vendors v ON b.vendor_id = v.id WHERE b.id = booking_id AND v.user_id = auth.uid()) OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
  );

CREATE POLICY "Admins can manage payments" ON payments
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
  );

-- RLS policies for reviews
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view verified reviews" ON reviews
  FOR SELECT USING (is_verified = true OR auth.uid() = customer_id);

CREATE POLICY "Customers can create reviews for their bookings" ON reviews
  FOR INSERT WITH CHECK (
    auth.uid() = customer_id AND
    EXISTS (SELECT 1 FROM bookings WHERE id = booking_id AND customer_id = auth.uid())
  );

-- RLS policies for video_reviews
ALTER TABLE video_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view video reviews" ON video_reviews
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM reviews WHERE id = review_id AND is_verified = true)
  );