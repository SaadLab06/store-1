-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wilayas ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Categories: public read
CREATE POLICY "categories_public_read" ON categories FOR SELECT USING (true);
-- Categories: admin write
CREATE POLICY "categories_admin_write" ON categories FOR ALL
  USING (auth.jwt() ->> 'email' = 'admin@visualtech.store')
  WITH CHECK (auth.jwt() ->> 'email' = 'admin@visualtech.store');

-- Products: public read (active only)
CREATE POLICY "products_public_read" ON products FOR SELECT USING (is_active = true);
-- Products: admin full access (including inactive)
CREATE POLICY "products_admin_all" ON products FOR ALL
  USING (auth.jwt() ->> 'email' = 'admin@visualtech.store')
  WITH CHECK (auth.jwt() ->> 'email' = 'admin@visualtech.store');

-- Wilayas: public read
CREATE POLICY "wilayas_public_read" ON wilayas FOR SELECT USING (true);

-- Orders: anyone can insert (guest checkout)
CREATE POLICY "orders_insert" ON orders FOR INSERT WITH CHECK (true);
-- Orders: admin can read all
CREATE POLICY "orders_admin_read" ON orders FOR SELECT
  USING (auth.jwt() ->> 'email' = 'admin@visualtech.store');
-- Orders: users can read their own
CREATE POLICY "orders_user_read" ON orders FOR SELECT
  USING (auth.uid() = user_id);
-- Orders: admin can update (status changes)
CREATE POLICY "orders_admin_update" ON orders FOR UPDATE
  USING (auth.jwt() ->> 'email' = 'admin@visualtech.store')
  WITH CHECK (auth.jwt() ->> 'email' = 'admin@visualtech.store');

-- Order Items: anyone can insert (via order creation)
CREATE POLICY "order_items_insert" ON order_items FOR INSERT WITH CHECK (true);
-- Order Items: admin can read all
CREATE POLICY "order_items_admin_read" ON order_items FOR SELECT
  USING (auth.jwt() ->> 'email' = 'admin@visualtech.store');
-- Order Items: users can read their own (via order)
CREATE POLICY "order_items_user_read" ON order_items FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
  ));

-- Profiles: users can read/update their own
CREATE POLICY "profiles_own_read" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_own_update" ON profiles FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
-- Profiles: admin can read all
CREATE POLICY "profiles_admin_read" ON profiles FOR SELECT
  USING (auth.jwt() ->> 'email' = 'admin@visualtech.store');

-- UPDATE THIS EMAIL if the admin account changes: admin@visualtech.store
