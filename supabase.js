// Divine Connect - Supabase Client Setup
// Initialize Supabase and provide database operation methods

class SupabaseClient {
  constructor() {
    this.url = CONFIG.SUPABASE.URL;
    this.anonKey = CONFIG.SUPABASE.ANON_KEY;
    this.headers = {
      'Content-Type': 'application/json',
      'apikey': this.anonKey,
      'Authorization': `Bearer ${this.anonKey}`,
    };
  }

  /**
   * Initialize Supabase Auth
   */
  async initializeAuth() {
    try {
      const response = await fetch(`${this.url}/auth/v1/verify`, {
        headers: this.headers,
      });
      return response.ok;
    } catch (error) {
      console.error('Auth initialization error:', error);
      return false;
    }
  }

  /**
   * Generic fetch method
   */
  async fetch(endpoint, options = {}) {
    const url = `${this.url}/rest/v1${endpoint}`;
    const defaultHeaders = { ...this.headers };
    
    // Add auth token if available
    const token = this.getAuthToken();
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return await response.json();
  }

  /**
   * Get stored auth token
   */
  getAuthToken() {
    const user = CONFIG.getCurrentUser();
    return user ? user.token : null;
  }

  // ============================
  // AUTHENTICATION
  // ============================

  /**
   * Register new user
   */
  async registerUser(email, password, userType) {
    try {
      const response = await fetch(`${this.url}/auth/v1/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': this.anonKey,
        },
        body: JSON.stringify({
          email,
          password,
          data: {
            user_type: userType,
          },
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error_description || error.message);
      }

      return await response.json();
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  /**
   * Login user
   */
  async loginUser(email, password) {
    try {
      const response = await fetch(`${this.url}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': this.anonKey,
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error_description || 'Login failed');
      }

      const data = await response.json();
      return {
        user: data.user,
        session: data.session,
        token: data.access_token,
      };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  /**
   * Logout user
   */
  async logoutUser() {
    try {
      localStorage.removeItem(CONFIG.STORAGE_KEYS.USER);
      return true;
    } catch (error) {
      console.error('Logout error:', error);
      return false;
    }
  }

  /**
   * Get current user
   */
  async getCurrentUser() {
    try {
      const token = this.getAuthToken();
      if (!token) return null;

      const response = await fetch(`${this.url}/auth/v1/user`, {
        headers: {
          'apikey': this.anonKey,
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.error('Get user error:', error);
      return null;
    }
  }

  // ============================
  // USER PROFILES
  // ============================

  /**
   * Create buyer profile
   */
  async createBuyerProfile(userId, profileData) {
    try {
      const response = await this.fetch('/buyer_profiles', {
        method: 'POST',
        body: JSON.stringify({
          user_id: userId,
          first_name: profileData.firstName,
          last_name: profileData.lastName,
          phone_number: profileData.phoneNumber,
          region: profileData.region,
          city: profileData.city,
        }),
      });
      return response;
    } catch (error) {
      console.error('Create buyer profile error:', error);
      throw error;
    }
  }

  /**
   * Create producer profile
   */
  async createProducerProfile(userId, profileData) {
    try {
      const response = await this.fetch('/producer_profiles', {
        method: 'POST',
        body: JSON.stringify({
          user_id: userId,
          business_name: profileData.businessName,
          owner_name: profileData.ownerName,
          phone_number: profileData.phoneNumber,
          whatsapp_number: profileData.whatsappNumber,
          email: profileData.email,
          business_category: profileData.businessCategory,
          region: profileData.region,
          city: profileData.city,
          business_description: profileData.businessDescription,
        }),
      });
      return response;
    } catch (error) {
      console.error('Create producer profile error:', error);
      throw error;
    }
  }

  /**
   * Get buyer profile by user ID
   */
  async getBuyerProfile(userId) {
    try {
      const response = await this.fetch(`/buyer_profiles?user_id=eq.${userId}`, {
        method: 'GET',
      });
      return response[0] || null;
    } catch (error) {
      console.error('Get buyer profile error:', error);
      return null;
    }
  }

  /**
   * Get producer profile by user ID
   */
  async getProducerProfile(userId) {
    try {
      const response = await this.fetch(`/producer_profiles?user_id=eq.${userId}`, {
        method: 'GET',
      });
      return response[0] || null;
    } catch (error) {
      console.error('Get producer profile error:', error);
      return null;
    }
  }

  /**
   * Update buyer profile
   */
  async updateBuyerProfile(profileId, updates) {
    try {
      const response = await this.fetch(`/buyer_profiles?id=eq.${profileId}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
      return response;
    } catch (error) {
      console.error('Update buyer profile error:', error);
      throw error;
    }
  }

  /**
   * Update producer profile
   */
  async updateProducerProfile(profileId, updates) {
    try {
      const response = await this.fetch(`/producer_profiles?id=eq.${profileId}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
      return response;
    } catch (error) {
      console.error('Update producer profile error:', error);
      throw error;
    }
  }

  // ============================
  // PRODUCTS
  // ============================

  /**
   * Get all products
   */
  async getProducts(filters = {}) {
    try {
      let query = '/products?status=eq.active';

      if (filters.categoryId) {
        query += `&category_id=eq.${filters.categoryId}`;
      }

      if (filters.producerId) {
        query += `&producer_id=eq.${filters.producerId}`;
      }

      if (filters.search) {
        query += `&name=ilike.%${filters.search}%`;
      }

      if (filters.minPrice) {
        query += `&price=gte.${filters.minPrice}`;
      }

      if (filters.maxPrice) {
        query += `&price=lte.${filters.maxPrice}`;
      }

      query += '&order=created_at.desc&limit=100';

      const response = await this.fetch(query, { method: 'GET' });
      return response;
    } catch (error) {
      console.error('Get products error:', error);
      return [];
    }
  }

  /**
   * Get featured products
   */
  async getFeaturedProducts() {
    try {
      const response = await this.fetch('/products?is_featured=eq.true&status=eq.active&limit=6', {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get featured products error:', error);
      return [];
    }
  }

  /**
   * Get single product
   */
  async getProductById(productId) {
    try {
      const response = await this.fetch(`/products?id=eq.${productId}`, {
        method: 'GET',
      });
      return response[0] || null;
    } catch (error) {
      console.error('Get product error:', error);
      return null;
    }
  }

  /**
   * Create product
   */
  async createProduct(productData) {
    try {
      const response = await this.fetch('/products', {
        method: 'POST',
        body: JSON.stringify({
          producer_id: productData.producerId,
          category_id: productData.categoryId,
          name: productData.name,
          description: productData.description,
          price: productData.price,
          unit_type: productData.unitType,
          quantity_available: productData.quantityAvailable,
          location: productData.location,
          sku: productData.sku || `SKU-${Date.now()}`,
        }),
      });
      return response[0];
    } catch (error) {
      console.error('Create product error:', error);
      throw error;
    }
  }

  /**
   * Update product
   */
  async updateProduct(productId, updates) {
    try {
      const response = await this.fetch(`/products?id=eq.${productId}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
      return response;
    } catch (error) {
      console.error('Update product error:', error);
      throw error;
    }
  }

  /**
   * Delete product
   */
  async deleteProduct(productId) {
    try {
      await this.fetch(`/products?id=eq.${productId}`, {
        method: 'DELETE',
      });
      return true;
    } catch (error) {
      console.error('Delete product error:', error);
      return false;
    }
  }

  // ============================
  // PRODUCT IMAGES
  // ============================

  /**
   * Get product images
   */
  async getProductImages(productId) {
    try {
      const response = await this.fetch(`/product_images?product_id=eq.${productId}&order=display_order.asc`, {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get product images error:', error);
      return [];
    }
  }

  /**
   * Add product image
   */
  async addProductImage(productId, imageUrl, isPrimary = false) {
    try {
      const response = await this.fetch('/product_images', {
        method: 'POST',
        body: JSON.stringify({
          product_id: productId,
          image_url: imageUrl,
          is_primary: isPrimary,
        }),
      });
      return response[0];
    } catch (error) {
      console.error('Add product image error:', error);
      throw error;
    }
  }

  // ============================
  // ORDERS
  // ============================

  /**
   * Create order
   */
  async createOrder(orderData) {
    try {
      const response = await this.fetch('/orders', {
        method: 'POST',
        body: JSON.stringify({
          buyer_id: orderData.buyerId,
          producer_id: orderData.producerId,
          product_id: orderData.productId,
          quantity: orderData.quantity,
          unit_price: orderData.unitPrice,
          total_amount: orderData.totalAmount,
          notes: orderData.notes,
          delivery_address: orderData.deliveryAddress,
        }),
      });
      return response[0];
    } catch (error) {
      console.error('Create order error:', error);
      throw error;
    }
  }

  /**
   * Get buyer orders
   */
  async getBuyerOrders(buyerId) {
    try {
      const response = await this.fetch(`/orders?buyer_id=eq.${buyerId}&order=created_at.desc`, {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get buyer orders error:', error);
      return [];
    }
  }

  /**
   * Get producer orders
   */
  async getProducerOrders(producerId) {
    try {
      const response = await this.fetch(`/orders?producer_id=eq.${producerId}&order=created_at.desc`, {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get producer orders error:', error);
      return [];
    }
  }

  /**
   * Update order status
   */
  async updateOrderStatus(orderId, status) {
    try {
      const response = await this.fetch(`/orders?id=eq.${orderId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      return response;
    } catch (error) {
      console.error('Update order status error:', error);
      throw error;
    }
  }

  // ============================
  // FAVORITES
  // ============================

  /**
   * Add to favorites
   */
  async addToFavorites(buyerId, productId) {
    try {
      const response = await this.fetch('/favorites', {
        method: 'POST',
        body: JSON.stringify({
          buyer_id: buyerId,
          product_id: productId,
        }),
      });
      return response[0];
    } catch (error) {
      console.error('Add to favorites error:', error);
      throw error;
    }
  }

  /**
   * Remove from favorites
   */
  async removeFromFavorites(buyerId, productId) {
    try {
      await this.fetch(`/favorites?buyer_id=eq.${buyerId}&product_id=eq.${productId}`, {
        method: 'DELETE',
      });
      return true;
    } catch (error) {
      console.error('Remove from favorites error:', error);
      return false;
    }
  }

  /**
   * Get buyer favorites
   */
  async getFavorites(buyerId) {
    try {
      const response = await this.fetch(`/favorites?buyer_id=eq.${buyerId}`, {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get favorites error:', error);
      return [];
    }
  }

  // ============================
  // REVIEWS
  // ============================

  /**
   * Get product reviews
   */
  async getProductReviews(productId) {
    try {
      const response = await this.fetch(`/reviews?product_id=eq.${productId}&status=eq.approved&order=created_at.desc`, {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get product reviews error:', error);
      return [];
    }
  }

  /**
   * Create review
   */
  async createReview(reviewData) {
    try {
      const response = await this.fetch('/reviews', {
        method: 'POST',
        body: JSON.stringify({
          product_id: reviewData.productId,
          buyer_id: reviewData.buyerId,
          producer_id: reviewData.producerId,
          rating: reviewData.rating,
          title: reviewData.title,
          comment: reviewData.comment,
        }),
      });
      return response[0];
    } catch (error) {
      console.error('Create review error:', error);
      throw error;
    }
  }

  // ============================
  // NOTIFICATIONS
  // ============================

  /**
   * Get user notifications
   */
  async getNotifications(userId) {
    try {
      const response = await this.fetch(`/notifications?user_id=eq.${userId}&order=created_at.desc&limit=20`, {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get notifications error:', error);
      return [];
    }
  }

  /**
   * Create notification
   */
  async createNotification(notificationData) {
    try {
      const response = await this.fetch('/notifications', {
        method: 'POST',
        body: JSON.stringify({
          user_id: notificationData.userId,
          title: notificationData.title,
          message: notificationData.message,
          notification_type: notificationData.type,
          related_entity_id: notificationData.entityId,
          related_entity_type: notificationData.entityType,
        }),
      });
      return response[0];
    } catch (error) {
      console.error('Create notification error:', error);
      throw error;
    }
  }

  /**
   * Mark notification as read
   */
  async markNotificationAsRead(notificationId) {
    try {
      await this.fetch(`/notifications?id=eq.${notificationId}`, {
        method: 'PATCH',
        body: JSON.stringify({ is_read: true }),
      });
      return true;
    } catch (error) {
      console.error('Mark notification as read error:', error);
      return false;
    }
  }

  // ============================
  // MESSAGES
  // ============================

  /**
   * Send message
   */
  async sendMessage(messageData) {
    try {
      const response = await this.fetch('/messages', {
        method: 'POST',
        body: JSON.stringify({
          sender_id: messageData.senderId,
          receiver_id: messageData.receiverId,
          product_id: messageData.productId,
          message_text: messageData.message,
          message_type: messageData.type || 'inquiry',
        }),
      });
      return response[0];
    } catch (error) {
      console.error('Send message error:', error);
      throw error;
    }
  }

  /**
   * Get user messages
   */
  async getUserMessages(userId) {
    try {
      const response = await this.fetch(`/messages?or=(sender_id.eq.${userId},receiver_id.eq.${userId})&order=created_at.desc&limit=50`, {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get user messages error:', error);
      return [];
    }
  }

  // ============================
  // CART
  // ============================

  /**
   * Add to cart
   */
  async addToCart(buyerId, productId, quantity = 1) {
    try {
      const response = await this.fetch('/cart_items', {
        method: 'POST',
        body: JSON.stringify({
          buyer_id: buyerId,
          product_id: productId,
          quantity,
        }),
      });
      return response[0];
    } catch (error) {
      console.error('Add to cart error:', error);
      throw error;
    }
  }

  /**
   * Get cart items
   */
  async getCartItems(buyerId) {
    try {
      const response = await this.fetch(`/cart_items?buyer_id=eq.${buyerId}`, {
        method: 'GET',
      });
      return response;
    } catch (error) {
      console.error('Get cart items error:', error);
      return [];
    }
  }

  /**
   * Remove from cart
   */
  async removeFromCart(cartItemId) {
    try {
      await this.fetch(`/cart_items?id=eq.${cartItemId}`, {
        method: 'DELETE',
      });
      return true;
    } catch (error) {
      console.error('Remove from cart error:', error);
      return false;
    }
  }

  /**
   * Update cart item quantity
   */
  async updateCartItemQuantity(cartItemId, quantity) {
    try {
      await this.fetch(`/cart_items?id=eq.${cartItemId}`, {
        method: 'PATCH',
        body: JSON.stringify({ quantity }),
      });
      return true;
    } catch (error) {
      console.error('Update cart item quantity error:', error);
      return false;
    }
  }

  // ============================
  // FILE UPLOAD
  // ============================

  /**
   * Upload file to Supabase Storage
   */
  async uploadFile(bucket, path, file) {
    try {
      const formData = new FormData();
      formData.append('', file);

      const token = this.getAuthToken();
      const headers = {
        'apikey': this.anonKey,
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(
        `${this.url}/storage/v1/object/${bucket}/${path}`,
        {
          method: 'POST',
          headers,
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error('File upload failed');
      }

      // Return the public URL
      return `${this.url}/storage/v1/object/public/${bucket}/${path}`;
    } catch (error) {
      console.error('File upload error:', error);
      throw error;
    }
  }

  /**
   * Delete file from Supabase Storage
   */
  async deleteFile(bucket, path) {
    try {
      const token = this.getAuthToken();
      const headers = {
        'apikey': this.anonKey,
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(
        `${this.url}/storage/v1/object/${bucket}/${path}`,
        {
          method: 'DELETE',
          headers,
        }
      );

      return response.ok;
    } catch (error) {
      console.error('File delete error:', error);
      return false;
    }
  }
}

// Initialize and export Supabase client
const supabase = new SupabaseClient();

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
  supabase.initializeAuth();
});
