# Divine Connect - Database & API Documentation

## Database Schema Overview

### Core Tables

#### 1. users
Store basic user information and authentication metadata.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  user_type VARCHAR(50) NOT NULL, -- 'buyer', 'producer', 'admin'
  is_active BOOLEAN DEFAULT TRUE,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP WITH TIME ZONE
)
```

#### 2. buyer_profiles
Profile information for buyer users.

```sql
CREATE TABLE buyer_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id),
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  profile_photo_url VARCHAR(500),
  region VARCHAR(100),
  city VARCHAR(100),
  address TEXT,
  bio TEXT,
  verification_status VARCHAR(50) DEFAULT 'pending'
)
```

**Fields:**
- `id` - Unique identifier
- `user_id` - Reference to user account
- `first_name` - Buyer's first name
- `last_name` - Buyer's last name
- `phone_number` - Contact phone
- `profile_photo_url` - Avatar URL from Supabase Storage
- `region` - Ghana region
- `city` - City of residence
- `address` - Full address for delivery
- `bio` - About section
- `verification_status` - pending | verified | rejected

#### 3. producer_profiles
Business profile information for producer users.

```sql
CREATE TABLE producer_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id),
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
  verification_status VARCHAR(50) DEFAULT 'pending',
  approval_status VARCHAR(50) DEFAULT 'pending',
  total_products INTEGER DEFAULT 0,
  total_sales INTEGER DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  response_time_hours INTEGER DEFAULT 24
)
```

**Fields:**
- `whatsapp_number` - Critical for buyer communication
- `business_category` - From predefined categories
- `approval_status` - pending | approved | rejected
- `rating` - Average rating from reviews (0-5)
- `response_time_hours` - Expected response time

#### 4. categories
Product categories.

```sql
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  icon_url VARCHAR(500),
  slug VARCHAR(100) UNIQUE NOT NULL,
  parent_category_id UUID REFERENCES categories(id),
  is_active BOOLEAN DEFAULT TRUE,
  display_order INTEGER
)
```

**Default Categories:**
- Agriculture
- Livestock
- Food Products
- Vegetables
- Fruits
- Manufacturing
- Textiles
- Furniture
- Handicrafts
- Building Materials
- Electronics

#### 5. products
Product listings by producers.

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  producer_id UUID NOT NULL REFERENCES producer_profiles(id),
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
  status VARCHAR(50) DEFAULT 'active'
)
```

**Unit Types:**
- Piece, Kg, Liter, Dozen, Box, Bundle, Gram, Meter, Pack, Ton

**Status Values:**
- active - Listed and available
- inactive - Temporarily not available
- discontinued - No longer sold

#### 6. product_images
Images for products (multiple per product).

```sql
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255),
  display_order INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT FALSE
)
```

#### 7. orders
Purchase orders from buyers to producers.

```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES buyer_profiles(id),
  producer_id UUID NOT NULL REFERENCES producer_profiles(id),
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(12, 2) NOT NULL,
  total_amount DECIMAL(12, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'GHS',
  status VARCHAR(50) DEFAULT 'pending',
  payment_status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(50) DEFAULT 'whatsapp',
  notes TEXT,
  delivery_address TEXT,
  estimated_delivery_date DATE,
  actual_delivery_date DATE
)
```

**Order Status Values:**
- pending - Order placed, awaiting producer response
- confirmed - Producer accepted
- shipped - In transit
- delivered - Received
- cancelled - Order cancelled

**Payment Status Values:**
- pending - Awaiting payment
- completed - Payment received
- failed - Payment declined

#### 8. favorites
Wishlist/favorites for buyers.

```sql
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES buyer_profiles(id),
  product_id UUID NOT NULL REFERENCES products(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
)
```

#### 9. reviews
Product reviews and ratings.

```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id),
  buyer_id UUID NOT NULL REFERENCES buyer_profiles(id),
  producer_id UUID NOT NULL REFERENCES producer_profiles(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(255),
  comment TEXT,
  is_verified_purchase BOOLEAN DEFAULT TRUE,
  helpful_count INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'pending'
)
```

**Review Status:**
- pending - Awaiting admin approval
- approved - Visible to public
- rejected - Not displayed

#### 10. messages
Direct messages between buyers and producers.

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sender_id UUID NOT NULL REFERENCES users(id),
  receiver_id UUID NOT NULL REFERENCES users(id),
  product_id UUID REFERENCES products(id),
  message_text TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP WITH TIME ZONE,
  message_type VARCHAR(50) DEFAULT 'inquiry'
)
```

#### 11. notifications
System notifications for users.

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  notification_type VARCHAR(50) NOT NULL,
  related_entity_id UUID,
  related_entity_type VARCHAR(50),
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP WITH TIME ZONE,
  action_url VARCHAR(500)
)
```

**Notification Types:**
- order - Order related
- product - Product related
- message - Message received
- review - Review posted
- system - System notification

#### 12. cart_items
Temporary shopping cart storage.

```sql
CREATE TABLE cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES buyer_profiles(id),
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL DEFAULT 1,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
)
```

#### 13. analytics
Producer business analytics.

```sql
CREATE TABLE analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  producer_id UUID NOT NULL REFERENCES producer_profiles(id),
  date DATE NOT NULL,
  total_views INTEGER DEFAULT 0,
  total_sales INTEGER DEFAULT 0,
  total_revenue DECIMAL(12, 2) DEFAULT 0.00,
  total_customers INTEGER DEFAULT 0,
  average_order_value DECIMAL(12, 2) DEFAULT 0.00
)
```

#### 14. audit_log
Admin actions audit trail.

```sql
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES users(id),
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id UUID NOT NULL,
  changes JSONB,
  ip_address INET,
  user_agent VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
)
```

## JavaScript API Reference

### Authentication (auth.js)

```javascript
// Login
authManager.handleLogin(event)

// Register buyer
authManager.handleBuyerRegister(event)

// Register producer
authManager.handleProducerRegister(event)

// Logout
authManager.handleLogout(event)

// Check authentication
authManager.requireAuthentication() // bool

// Check roles
authManager.requireBuyerRole()      // bool
authManager.requireProducerRole()   // bool
authManager.requireAdminRole()      // bool
```

### Products (products.js)

```javascript
// Display all products
productsManager.displayProducts()

// Display featured products
productsManager.displayFeaturedProducts()

// Get product by ID
productsManager.getProductById(productId)

// Create product
productsManager.handleAddProduct(event)

// Update product
productsManager.updateProduct(productId, updates)

// Delete product
productsManager.deleteProduct(productId)

// Add to favorites
productsManager.toggleFavorite(productId)

// Apply filters
productsManager.applyFilters()

// Search products
productsManager.handleLiveSearch(event)
```

### Cart (cart.js)

```javascript
// Get cart items
cartManager.getCartItems()

// Get cart count
cartManager.getCartItemsCount()

// Add to cart
cartManager.handleAddToCart(event)

// Remove from cart
cartManager.removeFromCart(productId)

// Update quantity
cartManager.updateQuantity(productId, quantity)

// Get totals
cartManager.getSubtotal()      // number
cartManager.getTotal()         // number

// Checkout
cartManager.handleCheckout(event)

// Clear cart
cartManager.clearCart()
```

### Supabase Client (supabase.js)

#### Authentication

```javascript
// Register
supabase.registerUser(email, password, userType)

// Login
supabase.loginUser(email, password)

// Logout
supabase.logoutUser()

// Get current user
supabase.getCurrentUser()
```

#### Profiles

```javascript
// Buyer
supabase.createBuyerProfile(userId, data)
supabase.getBuyerProfile(userId)
supabase.updateBuyerProfile(profileId, updates)

// Producer
supabase.createProducerProfile(userId, data)
supabase.getProducerProfile(userId)
supabase.updateProducerProfile(profileId, updates)
```

#### Products

```javascript
// Get products with filters
supabase.getProducts({
  categoryId: 'uuid',
  producerId: 'uuid',
  search: 'text',
  minPrice: 0,
  maxPrice: 1000
})

// Get featured
supabase.getFeaturedProducts()

// Get by ID
supabase.getProductById(productId)

// Create
supabase.createProduct(productData)

// Update
supabase.updateProduct(productId, updates)

// Delete
supabase.deleteProduct(productId)

// Images
supabase.getProductImages(productId)
supabase.addProductImage(productId, imageUrl, isPrimary)
```

#### Orders

```javascript
// Create
supabase.createOrder(orderData)

// Get buyer orders
supabase.getBuyerOrders(buyerId)

// Get producer orders
supabase.getProducerOrders(producerId)

// Update status
supabase.updateOrderStatus(orderId, status)
```

#### Favorites

```javascript
// Add
supabase.addToFavorites(buyerId, productId)

// Remove
supabase.removeFromFavorites(buyerId, productId)

// Get
supabase.getFavorites(buyerId)
```

#### Reviews

```javascript
// Get product reviews
supabase.getProductReviews(productId)

// Create
supabase.createReview(reviewData)
```

#### Messages

```javascript
// Send
supabase.sendMessage(messageData)

// Get user messages
supabase.getUserMessages(userId)
```

#### Notifications

```javascript
// Get
supabase.getNotifications(userId)

// Create
supabase.createNotification(notificationData)

// Mark as read
supabase.markNotificationAsRead(notificationId)
```

#### Cart

```javascript
// Add item
supabase.addToCart(buyerId, productId, quantity)

// Get items
supabase.getCartItems(buyerId)

// Remove item
supabase.removeFromCart(cartItemId)

// Update quantity
supabase.updateCartItemQuantity(cartItemId, quantity)
```

#### File Upload

```javascript
// Upload file
supabase.uploadFile(bucket, path, file)
// Returns: public URL

// Delete file
supabase.deleteFile(bucket, path)
// Returns: bool
```

### WhatsApp Integration (whatsapp.js)

```javascript
// Handle purchase with WhatsApp
whatsappIntegration.handleProductPurchase(productId, quantity)

// Send direct message
whatsappIntegration.sendDirectMessage(producerId, message)

// Format phone number
whatsappIntegration.formatPhoneNumber(phoneNumber)

// Validate phone
whatsappIntegration.isValidWhatsAppNumber(phoneNumber)

// Share product
whatsappIntegration.shareProductOnWhatsApp(product)

// Create business link
whatsappIntegration.createBusinessLink(phoneNumber, message)
```

### Email Service (emailjs-service.js)

```javascript
// Buyer registration
emailJSService.sendBuyerRegistrationEmail(data)

// Producer registration
emailJSService.sendProducerRegistrationEmail(data)

// Order confirmation (buyer)
emailJSService.sendOrderConfirmationToBuyer(orderData)

// Order confirmation (producer)
emailJSService.sendOrderConfirmationToProducer(orderData)

// Product added
emailJSService.sendProductAddedNotification(data)

// New inquiry
emailJSService.sendNewInquiryNotification(data)

// Order status update
emailJSService.sendOrderStatusUpdate(data)

// Password reset
emailJSService.sendPasswordResetEmail(data)

// Review notification
emailJSService.sendReviewNotification(data)

// Producer approval
emailJSService.sendProducerApprovalEmail(data)
```

### Utilities (utils.js)

```javascript
// Formatting
Utils.formatDate(date)
Utils.formatDateTime(date)
Utils.formatCurrency(amount)
Utils.formatNumber(number)
Utils.timeAgo(date)
Utils.truncate(text, length)
Utils.capitalize(text)

// Validation
Utils.isValidEmail(email)
Utils.isValidPhone(phone)
Utils.isValidPassword(password)

// String operations
Utils.slugify(text)
Utils.capitalizeWords(text)

// Object operations
Utils.deepClone(obj)
Utils.mergeObjects(target, source)
Utils.isEmpty(obj)
Utils.generateId(length)

// URL/Query
Utils.getQueryParam(param)
Utils.getAllQueryParams()
Utils.setQueryParam(param, value)

// DOM
Utils.copyToClipboard(text)
Utils.isInViewport(element)
Utils.scrollToElement(element, smooth)
Utils.getScrollPosition()

// Device
Utils.isMobileDevice()
Utils.getDeviceType()

// File operations
Utils.formatFileSize(bytes)
Utils.isValidFileType(file, allowedTypes)
Utils.isValidFileSize(file, maxSizeInMB)
Utils.readFileAsDataURL(file)

// Notification
Utils.createNotification(message, type, duration)
Utils.showLoadingSpinner()
Utils.hideLoadingSpinner()
Utils.showModal(modalId)
Utils.hideModal(modalId)

// Advanced
Utils.debounce(func, wait)
Utils.throttle(func, limit)
Utils.sleep(ms)
Utils.retry(fn, maxAttempts, delay)

// Caching
Utils.cacheData(key, data, expirationMinutes)
Utils.getCachedData(key)
Utils.removeCachedData(key)
Utils.clearAllCache()

// Export
Utils.exportAsJSON(data, filename)
Utils.exportAsCSV(data, filename)

// Date operations
Utils.getCurrentTimestamp()
Utils.compareDates(date1, date2)
Utils.getDateRange(days)
```

## Row Level Security (RLS) Policies

All tables have RLS enabled. Key policies:

**users** - Users can only see their own record
**buyer_profiles** - All public, users can update own
**producer_profiles** - Approved producers public, users can update own
**products** - Only active products visible, producers manage own
**orders** - Users see own orders
**favorites** - Users manage own
**messages** - Users see own conversations
**notifications** - Users see own
**cart_items** - Users manage own

## Example API Calls

### Register Buyer

```javascript
const data = {
  email: 'buyer@example.com',
  password: 'SecurePass123!',
  firstName: 'John',
  lastName: 'Doe',
  phoneNumber: '+233123456789',
  region: 'Greater Accra',
  city: 'Accra'
};

await authManager.handleBuyerRegister({
  preventDefault: () => {},
  ...data
});
```

### Create Product

```javascript
const productData = {
  producerId: 'uuid',
  name: 'Fresh Tomatoes',
  description: 'Organic fresh tomatoes',
  categoryId: 'category-uuid',
  price: 50,
  unitType: 'Kg',
  quantityAvailable: 100,
  location: 'Accra'
};

const product = await supabase.createProduct(productData);
```

### Create Order

```javascript
const orderData = {
  buyerId: 'buyer-uuid',
  producerId: 'producer-uuid',
  productId: 'product-uuid',
  quantity: 5,
  unitPrice: 50,
  totalAmount: 250
};

const order = await supabase.createOrder(orderData);

// Then open WhatsApp
whatsappIntegration.openWhatsApp(
  producerWhatsappNumber,
  "Order message text"
);
```

## Error Handling

All methods include error handling:

```javascript
try {
  const result = await supabase.getProducts();
} catch (error) {
  console.error('Error:', error.message);
  authManager.showError('Failed to load products');
}
```

## Rate Limiting Recommendations

- Implement rate limiting for:
  - Login attempts: 5 per minute
  - Password reset: 3 per hour
  - File uploads: 10 per hour
  - API calls: 100 per minute

## Performance Considerations

1. **Indexing** - All frequently queried columns have indexes
2. **Pagination** - Use limit/offset for large datasets
3. **Caching** - Cache products and categories client-side
4. **Lazy Loading** - Load images on scroll
5. **Compression** - Enable gzip for API responses

---

For more information, see README.md and SETUP_GUIDE.md
