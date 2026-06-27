-- Divine Connect Database Schema
-- PostgreSQL/Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===========================
-- USERS TABLE
-- ===========================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  user_type VARCHAR(50) NOT NULL CHECK (user_type IN ('buyer', 'producer', 'admin')),
  is_active BOOLEAN DEFAULT TRUE,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP WITH TIME ZONE
);

-- ===========================
-- BUYER PROFILE
-- ===========================
CREATE TABLE buyer_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  profile_photo_url VARCHAR(500),
  region VARCHAR(100),
  city VARCHAR(100),
  address TEXT,
  bio TEXT,
  verification_status VARCHAR(50) DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- PRODUCER PROFILE
-- ===========================
CREATE TABLE producer_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  business_name VARCHAR(255) NOT NULL UNIQUE,
  owner_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  whatsapp_number VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  business_category VARCHAR(100) NOT NULL,
  region VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  business_description TEXT,
  profile_photo_url VARCHAR(500),
  logo_url VARCHAR(500),
  website_url VARCHAR(500),
  verification_status VARCHAR(50) DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  approval_status VARCHAR(50) DEFAULT 'pending' CHECK (approval_status IN ('pending', 'approved', 'rejected')),
  total_products INTEGER DEFAULT 0,
  total_sales INTEGER DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  response_time_hours INTEGER DEFAULT 24,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- CATEGORIES
-- ===========================
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  icon_url VARCHAR(500),
  slug VARCHAR(100) UNIQUE NOT NULL,
  parent_category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- PRODUCTS
-- ===========================
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  producer_id UUID NOT NULL REFERENCES producer_profiles(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES categories(id),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(12, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'GHS',
  unit_type VARCHAR(50) NOT NULL,
  quantity_available INTEGER NOT NULL DEFAULT 0,
  location VARCHAR(255),
  sku VARCHAR(100) UNIQUE,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  total_reviews INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  view_count INTEGER DEFAULT 0,
  purchase_count INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'discontinued')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- PRODUCT IMAGES
-- ===========================
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255),
  display_order INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- ORDERS
-- ===========================
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES buyer_profiles(id) ON DELETE CASCADE,
  producer_id UUID NOT NULL REFERENCES producer_profiles(id),
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(12, 2) NOT NULL,
  total_amount DECIMAL(12, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'GHS',
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed')),
  payment_method VARCHAR(50) DEFAULT 'whatsapp',
  notes TEXT,
  delivery_address TEXT,
  estimated_delivery_date DATE,
  actual_delivery_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- FAVORITES/WISHLIST
-- ===========================
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES buyer_profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(buyer_id, product_id)
);

-- ===========================
-- REVIEWS & RATINGS
-- ===========================
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  buyer_id UUID NOT NULL REFERENCES buyer_profiles(id) ON DELETE CASCADE,
  producer_id UUID NOT NULL REFERENCES producer_profiles(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(255),
  comment TEXT,
  is_verified_purchase BOOLEAN DEFAULT TRUE,
  helpful_count INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- MESSAGES/INQUIRIES
-- ===========================
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  message_text TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP WITH TIME ZONE,
  message_type VARCHAR(50) DEFAULT 'inquiry' CHECK (message_type IN ('inquiry', 'quote', 'general')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- NOTIFICATIONS
-- ===========================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  notification_type VARCHAR(50) NOT NULL,
  related_entity_id UUID,
  related_entity_type VARCHAR(50),
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP WITH TIME ZONE,
  action_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- CART (TEMPORARY)
-- ===========================
CREATE TABLE cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES buyer_profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(buyer_id, product_id)
);

-- ===========================
-- ANALYTICS
-- ===========================
CREATE TABLE analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  producer_id UUID NOT NULL REFERENCES producer_profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  total_views INTEGER DEFAULT 0,
  total_sales INTEGER DEFAULT 0,
  total_revenue DECIMAL(12, 2) DEFAULT 0.00,
  total_customers INTEGER DEFAULT 0,
  average_order_value DECIMAL(12, 2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(producer_id, date)
);

-- ===========================
-- ADMIN AUDIT LOG
-- ===========================
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id UUID NOT NULL,
  changes JSONB,
  ip_address INET,
  user_agent VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- INDEXES
-- ===========================

-- Users indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_user_type ON users(user_type);
CREATE INDEX idx_users_created_at ON users(created_at);

-- Buyer profiles indexes
CREATE INDEX idx_buyer_profiles_user_id ON buyer_profiles(user_id);
CREATE INDEX idx_buyer_profiles_region_city ON buyer_profiles(region, city);

-- Producer profiles indexes
CREATE INDEX idx_producer_profiles_user_id ON producer_profiles(user_id);
CREATE INDEX idx_producer_profiles_business_name ON producer_profiles(business_name);
CREATE INDEX idx_producer_profiles_region_city ON producer_profiles(region, city);
CREATE INDEX idx_producer_profiles_approval_status ON producer_profiles(approval_status);

-- Categories indexes
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent ON categories(parent_category_id);

-- Products indexes
CREATE INDEX idx_products_producer_id ON products(producer_id);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_created_at ON products(created_at);
CREATE INDEX idx_products_is_available ON products(is_available);
CREATE INDEX idx_products_is_featured ON products(is_featured);

-- Product images indexes
CREATE INDEX idx_product_images_product_id ON product_images(product_id);

-- Orders indexes
CREATE INDEX idx_orders_buyer_id ON orders(buyer_id);
CREATE INDEX idx_orders_producer_id ON orders(producer_id);
CREATE INDEX idx_orders_product_id ON orders(product_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);

-- Favorites indexes
CREATE INDEX idx_favorites_buyer_id ON favorites(buyer_id);
CREATE INDEX idx_favorites_product_id ON favorites(product_id);

-- Reviews indexes
CREATE INDEX idx_reviews_product_id ON reviews(product_id);
CREATE INDEX idx_reviews_buyer_id ON reviews(buyer_id);
CREATE INDEX idx_reviews_producer_id ON reviews(producer_id);
CREATE INDEX idx_reviews_status ON reviews(status);

-- Messages indexes
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX idx_messages_is_read ON messages(is_read);

-- Notifications indexes
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);

-- Cart indexes
CREATE INDEX idx_cart_items_buyer_id ON cart_items(buyer_id);

-- Analytics indexes
CREATE INDEX idx_analytics_producer_id ON analytics(producer_id);
CREATE INDEX idx_analytics_date ON analytics(date);

-- ===========================
-- ROW LEVEL SECURITY (RLS)
-- ===========================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE buyer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE producer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- Users RLS - Users can only see their own record
CREATE POLICY "Users can view their own record" ON users
  FOR SELECT USING (auth.uid()::text = id::text OR (SELECT user_type FROM users WHERE id = auth.uid()::text) = 'admin');

CREATE POLICY "Users can update their own record" ON users
  FOR UPDATE USING (auth.uid()::text = id::text);

-- Buyer profiles RLS
CREATE POLICY "Buyers can view all public profiles" ON buyer_profiles
  FOR SELECT USING (TRUE);

CREATE POLICY "Buyers can update own profile" ON buyer_profiles
  FOR UPDATE USING (user_id::text = auth.uid()::text);

CREATE POLICY "Buyers can insert own profile" ON buyer_profiles
  FOR INSERT WITH CHECK (user_id::text = auth.uid()::text);

-- Producer profiles RLS
CREATE POLICY "Anyone can view approved producers" ON producer_profiles
  FOR SELECT USING (approval_status = 'approved' OR user_id::text = auth.uid()::text);

CREATE POLICY "Producers can update own profile" ON producer_profiles
  FOR UPDATE USING (user_id::text = auth.uid()::text);

CREATE POLICY "Producers can insert own profile" ON producer_profiles
  FOR INSERT WITH CHECK (user_id::text = auth.uid()::text);

-- Products RLS
CREATE POLICY "Anyone can view active products" ON products
  FOR SELECT USING (status = 'active');

CREATE POLICY "Producers can insert own products" ON products
  FOR INSERT WITH CHECK (
    producer_id::text IN (
      SELECT id::text FROM producer_profiles WHERE user_id::text = auth.uid()::text
    )
  );

CREATE POLICY "Producers can update own products" ON products
  FOR UPDATE USING (
    producer_id::text IN (
      SELECT id::text FROM producer_profiles WHERE user_id::text = auth.uid()::text
    )
  );

CREATE POLICY "Producers can delete own products" ON products
  FOR DELETE USING (
    producer_id::text IN (
      SELECT id::text FROM producer_profiles WHERE user_id::text = auth.uid()::text
    )
  );

-- Product images RLS
CREATE POLICY "Anyone can view active product images" ON product_images
  FOR SELECT USING (
    product_id IN (
      SELECT id FROM products WHERE status = 'active'
    )
  );

-- Orders RLS
CREATE POLICY "Users can view their orders" ON orders
  FOR SELECT USING (
    buyer_id::text IN (SELECT id::text FROM buyer_profiles WHERE user_id::text = auth.uid()::text) OR
    producer_id::text IN (SELECT id::text FROM producer_profiles WHERE user_id::text = auth.uid()::text)
  );

CREATE POLICY "Buyers can insert orders" ON orders
  FOR INSERT WITH CHECK (
    buyer_id::text IN (SELECT id::text FROM buyer_profiles WHERE user_id::text = auth.uid()::text)
  );

-- Favorites RLS
CREATE POLICY "Users can manage own favorites" ON favorites
  FOR ALL USING (
    buyer_id::text IN (SELECT id::text FROM buyer_profiles WHERE user_id::text = auth.uid()::text)
  );

-- Reviews RLS
CREATE POLICY "Anyone can view approved reviews" ON reviews
  FOR SELECT USING (status = 'approved');

CREATE POLICY "Buyers can insert reviews" ON reviews
  FOR INSERT WITH CHECK (
    buyer_id::text IN (SELECT id::text FROM buyer_profiles WHERE user_id::text = auth.uid()::text)
  );

-- Messages RLS
CREATE POLICY "Users can view own messages" ON messages
  FOR SELECT USING (
    sender_id::text = auth.uid()::text OR receiver_id::text = auth.uid()::text
  );

CREATE POLICY "Users can send messages" ON messages
  FOR INSERT WITH CHECK (sender_id::text = auth.uid()::text);

-- Notifications RLS
CREATE POLICY "Users can view own notifications" ON notifications
  FOR SELECT USING (user_id::text = auth.uid()::text);

CREATE POLICY "Users can update own notifications" ON notifications
  FOR UPDATE USING (user_id::text = auth.uid()::text);

-- Cart items RLS
CREATE POLICY "Users can manage own cart" ON cart_items
  FOR ALL USING (
    buyer_id::text IN (SELECT id::text FROM buyer_profiles WHERE user_id::text = auth.uid()::text)
  );

-- Analytics RLS
CREATE POLICY "Producers can view own analytics" ON analytics
  FOR SELECT USING (
    producer_id::text IN (SELECT id::text FROM producer_profiles WHERE user_id::text = auth.uid()::text)
  );

-- ===========================
-- INITIAL DATA
-- ===========================

-- Insert default categories
INSERT INTO categories (name, description, slug, display_order, is_active) VALUES
('Agriculture', 'Farm produce and agricultural products', 'agriculture', 1, TRUE),
('Livestock', 'Livestock and animal products', 'livestock', 2, TRUE),
('Food Products', 'Processed and packaged food items', 'food-products', 3, TRUE),
('Vegetables', 'Fresh vegetables', 'vegetables', 4, TRUE),
('Fruits', 'Fresh fruits', 'fruits', 5, TRUE),
('Manufacturing', 'Manufactured goods', 'manufacturing', 6, TRUE),
('Textiles', 'Fabrics and textile products', 'textiles', 7, TRUE),
('Furniture', 'Furniture and home furnishings', 'furniture', 8, TRUE),
('Handicrafts', 'Handmade and artisan products', 'handicrafts', 9, TRUE),
('Building Materials', 'Construction and building materials', 'building-materials', 10, TRUE),
('Electronics', 'Electronics and gadgets', 'electronics', 11, TRUE)
ON CONFLICT (slug) DO NOTHING;
