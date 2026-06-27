// Divine Connect - Configuration File
// Update these values with your actual API credentials

const CONFIG = {
  // ============================
  // SUPABASE CONFIGURATION
  // ============================
  SUPABASE: {
    URL: 'https://your-project.supabase.co',
    ANON_KEY: 'your-supabase-anon-key',
    SERVICE_ROLE_KEY: 'your-service-role-key', // Only use on server side
  },

  // ============================
  // EMAIL.JS CONFIGURATION
  // ============================
  EMAILJS: {
    SERVICE_ID: 'your-emailjs-service-id',
    TEMPLATE_IDS: {
      BUYER_REGISTRATION: 'your-buyer-registration-template-id',
      PRODUCER_REGISTRATION: 'your-producer-registration-template-id',
      ORDER_CONFIRMATION_BUYER: 'your-order-confirmation-buyer-template-id',
      ORDER_CONFIRMATION_PRODUCER: 'your-order-confirmation-producer-template-id',
      PRODUCT_ADDED: 'your-product-added-template-id',
      NEW_INQUIRY: 'your-new-inquiry-template-id',
      ORDER_STATUS_UPDATE: 'your-order-status-update-template-id',
    },
    PUBLIC_KEY: 'your-emailjs-public-key',
  },

  // ============================
  // GOOGLE MAPS CONFIGURATION
  // ============================
  GOOGLE_MAPS: {
    API_KEY: 'your-google-maps-api-key',
  },

  // ============================
  // FONT AWESOME CONFIGURATION
  // ============================
  FONT_AWESOME: {
    CDN_LINK: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  },

  // ============================
  // AOS ANIMATION CONFIGURATION
  // ============================
  AOS: {
    CDN_LINK: 'https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js',
    CSS_LINK: 'https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css',
  },

  // ============================
  // CHART.JS CONFIGURATION
  // ============================
  CHART_JS: {
    CDN_LINK: 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js',
  },

  // ============================
  // APPLICATION SETTINGS
  // ============================
  APP: {
    NAME: 'Divine Connect',
    DESCRIPTION: 'Ghana\'s Premier Local Producer Marketplace',
    VERSION: '1.0.0',
    ENVIRONMENT: 'production', // 'development' or 'production'
    DEBUG: false,
    ITEMS_PER_PAGE: 12,
    CART_EXPIRY_DAYS: 30,
    ORDER_EXPIRY_HOURS: 48,
  },

  // ============================
  // PAYMENT SETTINGS
  // ============================
  PAYMENT: {
    CURRENCY: 'GHS',
    CURRENCY_SYMBOL: '₵',
    TAX_PERCENTAGE: 0, // No tax for now
    SHIPPING_COST: 0, // No shipping, buyer arranges with producer
  },

  // ============================
  // GHANA REGIONS
  // ============================
  REGIONS: [
    'Ashanti',
    'Brong Ahafo',
    'Central',
    'Eastern',
    'Greater Accra',
    'Northern',
    'Savanna',
    'Upper East',
    'Upper West',
    'Volta',
    'Western',
    'Western North',
    'Ahafo',
    'Bono East',
    'North East',
    'Oti',
  ],

  // ============================
  // PRODUCT CATEGORIES
  // ============================
  CATEGORIES: [
    {
      id: 'agriculture',
      name: 'Agriculture',
      icon: 'fas fa-leaf',
    },
    {
      id: 'livestock',
      name: 'Livestock',
      icon: 'fas fa-cow',
    },
    {
      id: 'food-products',
      name: 'Food Products',
      icon: 'fas fa-apple-alt',
    },
    {
      id: 'vegetables',
      name: 'Vegetables',
      icon: 'fas fa-carrot',
    },
    {
      id: 'fruits',
      name: 'Fruits',
      icon: 'fas fa-lemon',
    },
    {
      id: 'manufacturing',
      name: 'Manufacturing',
      icon: 'fas fa-industry',
    },
    {
      id: 'textiles',
      name: 'Textiles',
      icon: 'fas fa-shirt',
    },
    {
      id: 'furniture',
      name: 'Furniture',
      icon: 'fas fa-chair',
    },
    {
      id: 'handicrafts',
      name: 'Handicrafts',
      icon: 'fas fa-palette',
    },
    {
      id: 'building-materials',
      name: 'Building Materials',
      icon: 'fas fa-hammer',
    },
    {
      id: 'electronics',
      name: 'Electronics',
      icon: 'fas fa-microchip',
    },
  ],

  // ============================
  // UNIT TYPES
  // ============================
  UNIT_TYPES: [
    'Piece',
    'Kg',
    'Liter',
    'Dozen',
    'Box',
    'Bundle',
    'Gram',
    'Meter',
    'Pack',
    'Ton',
  ],

  // ============================
  // MESSAGE TEMPLATES
  // ============================
  WHATSAPP_MESSAGE_TEMPLATE: (product, buyer, quantity) => {
    return `Hello,

I am interested in purchasing the following product from Divine Connect:

Product Name: ${product.name}
Price: ₵${product.price.toFixed(2)}
Quantity: ${quantity}
Unit Type: ${product.unitType}

Buyer Name: ${buyer.firstName} ${buyer.lastName}
Buyer Phone: ${buyer.phoneNumber}

Please provide payment and delivery details.

Thank you.`;
  },

  // ============================
  // LOCAL STORAGE KEYS
  // ============================
  STORAGE_KEYS: {
    USER: 'divine_connect_user',
    CART: 'divine_connect_cart',
    FAVORITES: 'divine_connect_favorites',
    THEME: 'divine_connect_theme',
    LANGUAGE: 'divine_connect_language',
  },

  // ============================
  // API ENDPOINTS
  // ============================
  API: {
    BASE_URL: '/api',
    TIMEOUT: 30000, // 30 seconds
  },

  // ============================
  // VALIDATION RULES
  // ============================
  VALIDATION: {
    PASSWORD_MIN_LENGTH: 8,
    PASSWORD_REGEX: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE_REGEX: /^[\d\s\-\+\(\)]{7,20}$/,
    BUSINESS_NAME_MIN_LENGTH: 3,
    PRODUCT_NAME_MIN_LENGTH: 3,
  },

  // ============================
  // ERROR MESSAGES
  // ============================
  ERROR_MESSAGES: {
    NETWORK_ERROR: 'Network connection error. Please try again.',
    INVALID_EMAIL: 'Please enter a valid email address.',
    INVALID_PASSWORD: 'Password must be at least 8 characters with uppercase, lowercase, number and special character.',
    EMAIL_EXISTS: 'This email is already registered.',
    INVALID_CREDENTIALS: 'Invalid email or password.',
    UNAUTHORIZED: 'You do not have permission to perform this action.',
    SERVER_ERROR: 'Server error. Please try again later.',
    NOT_FOUND: 'Resource not found.',
    VALIDATION_ERROR: 'Please check your input and try again.',
  },

  // ============================
  // SUCCESS MESSAGES
  // ============================
  SUCCESS_MESSAGES: {
    REGISTRATION_SUCCESS: 'Account created successfully! You will receive a confirmation email.',
    LOGIN_SUCCESS: 'Logged in successfully!',
    PROFILE_UPDATED: 'Profile updated successfully!',
    PRODUCT_ADDED: 'Product added successfully!',
    PRODUCT_UPDATED: 'Product updated successfully!',
    PRODUCT_DELETED: 'Product deleted successfully!',
    ORDER_CREATED: 'Order created! You will be redirected to WhatsApp.',
    FAVORITES_UPDATED: 'Favorites updated!',
  },

  // ============================
  // HELPER FUNCTIONS
  // ============================
  
  /**
   * Format currency
   */
  formatCurrency: (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'GHS',
    }).format(amount).replace('GHS', '₵');
  },

  /**
   * Format date
   */
  formatDate: (date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(date));
  },

  /**
   * Format time
   */
  formatTime: (date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(new Date(date));
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    const user = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.USER) || 'null');
    return user !== null && user.id;
  },

  /**
   * Get current user from localStorage
   */
  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.USER) || 'null');
  },

  /**
   * Get user type
   */
  getUserType: () => {
    const user = CONFIG.getCurrentUser();
    return user ? user.user_type : null;
  },
};

// Export for use in both browser and Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
