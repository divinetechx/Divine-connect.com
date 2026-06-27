// Divine Connect - Authentication Module
// Handles user registration, login, logout, and session management

class AuthManager {
  constructor() {
    this.currentUser = CONFIG.getCurrentUser();
    this.initializeEventListeners();
  }

  /**
   * Initialize event listeners for auth forms
   */
  initializeEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => this.handleLogin(e));
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', (e) => this.handleRegister(e));
    }

    // Buyer register form
    const buyerRegisterForm = document.getElementById('buyerRegisterForm');
    if (buyerRegisterForm) {
      buyerRegisterForm.addEventListener('submit', (e) => this.handleBuyerRegister(e));
    }

    // Producer register form
    const producerRegisterForm = document.getElementById('producerRegisterForm');
    if (producerRegisterForm) {
      producerRegisterForm.addEventListener('submit', (e) => this.handleProducerRegister(e));
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => this.handleLogout(e));
    }

    // Check auth on page load
    this.checkAuthentication();
  }

  /**
   * Check if user is authenticated
   */
  checkAuthentication() {
    const user = CONFIG.getCurrentUser();
    
    if (user) {
      // Update UI for logged-in user
      this.updateUIForLoggedInUser(user);
    } else {
      // Update UI for logged-out user
      this.updateUIForLoggedOutUser();
    }
  }

  /**
   * Handle user login
   */
  async handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail')?.value.trim();
    const password = document.getElementById('loginPassword')?.value;

    if (!email || !password) {
      this.showError('Please fill in all fields');
      return;
    }

    if (!this.validateEmail(email)) {
      this.showError(CONFIG.ERROR_MESSAGES.INVALID_EMAIL);
      return;
    }

    try {
      this.showLoading('Logging in...');

      const response = await supabase.loginUser(email, password);
      
      // Save user and token to localStorage
      const userData = {
        id: response.user.id,
        email: response.user.email,
        user_type: response.user.user_metadata?.user_type || 'buyer',
        token: response.token,
        created_at: response.user.created_at,
      };

      localStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(userData));
      this.currentUser = userData;

      this.showSuccess(CONFIG.SUCCESS_MESSAGES.LOGIN_SUCCESS);

      // Redirect based on user type
      setTimeout(() => {
        if (userData.user_type === 'producer') {
          window.location.href = '/producer-dashboard.html';
        } else if (userData.user_type === 'admin') {
          window.location.href = '/admin-dashboard.html';
        } else {
          window.location.href = '/buyer-dashboard.html';
        }
      }, 1500);

    } catch (error) {
      console.error('Login error:', error);
      this.showError(CONFIG.ERROR_MESSAGES.INVALID_CREDENTIALS);
    }
  }

  /**
   * Handle buyer registration
   */
  async handleBuyerRegister(event) {
    event.preventDefault();

    const formData = {
      email: document.getElementById('buyerEmail')?.value.trim(),
      password: document.getElementById('buyerPassword')?.value,
      confirmPassword: document.getElementById('buyerConfirmPassword')?.value,
      firstName: document.getElementById('buyerFirstName')?.value.trim(),
      lastName: document.getElementById('buyerLastName')?.value.trim(),
      phoneNumber: document.getElementById('buyerPhone')?.value.trim(),
      region: document.getElementById('buyerRegion')?.value,
      city: document.getElementById('buyerCity')?.value.trim(),
    };

    // Validation
    const validation = this.validateBuyerRegistration(formData);
    if (!validation.valid) {
      this.showError(validation.error);
      return;
    }

    try {
      this.showLoading('Creating account...');

      // Register user
      const authResponse = await supabase.registerUser(formData.email, formData.password, 'buyer');

      // Create buyer profile
      const profileData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber,
        region: formData.region,
        city: formData.city,
      };

      await supabase.createBuyerProfile(authResponse.user.id, profileData);

      // Send registration email
      await emailJSService.sendBuyerRegistrationEmail({
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
      });

      // Save user
      const userData = {
        id: authResponse.user.id,
        email: authResponse.user.email,
        user_type: 'buyer',
        token: authResponse.session?.access_token,
      };

      localStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(userData));

      this.showSuccess(CONFIG.SUCCESS_MESSAGES.REGISTRATION_SUCCESS);

      setTimeout(() => {
        window.location.href = '/buyer-dashboard.html';
      }, 2000);

    } catch (error) {
      console.error('Registration error:', error);
      if (error.message.includes('already registered')) {
        this.showError(CONFIG.ERROR_MESSAGES.EMAIL_EXISTS);
      } else {
        this.showError(error.message || CONFIG.ERROR_MESSAGES.SERVER_ERROR);
      }
    }
  }

  /**
   * Handle producer registration
   */
  async handleProducerRegister(event) {
    event.preventDefault();

    const formData = {
      email: document.getElementById('producerEmail')?.value.trim(),
      password: document.getElementById('producerPassword')?.value,
      confirmPassword: document.getElementById('producerConfirmPassword')?.value,
      businessName: document.getElementById('producerBusinessName')?.value.trim(),
      ownerName: document.getElementById('producerOwnerName')?.value.trim(),
      phoneNumber: document.getElementById('producerPhone')?.value.trim(),
      whatsappNumber: document.getElementById('producerWhatsapp')?.value.trim(),
      businessCategory: document.getElementById('producerCategory')?.value,
      region: document.getElementById('producerRegion')?.value,
      city: document.getElementById('producerCity')?.value.trim(),
      businessDescription: document.getElementById('producerDescription')?.value.trim(),
    };

    // Validation
    const validation = this.validateProducerRegistration(formData);
    if (!validation.valid) {
      this.showError(validation.error);
      return;
    }

    try {
      this.showLoading('Creating producer account...');

      // Register user
      const authResponse = await supabase.registerUser(formData.email, formData.password, 'producer');

      // Create producer profile
      const profileData = {
        businessName: formData.businessName,
        ownerName: formData.ownerName,
        phoneNumber: formData.phoneNumber,
        whatsappNumber: formData.whatsappNumber,
        email: formData.email,
        businessCategory: formData.businessCategory,
        region: formData.region,
        city: formData.city,
        businessDescription: formData.businessDescription,
      };

      await supabase.createProducerProfile(authResponse.user.id, profileData);

      // Send registration email
      await emailJSService.sendProducerRegistrationEmail({
        email: formData.email,
        businessName: formData.businessName,
        ownerName: formData.ownerName,
      });

      // Save user
      const userData = {
        id: authResponse.user.id,
        email: authResponse.user.email,
        user_type: 'producer',
        token: authResponse.session?.access_token,
      };

      localStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(userData));

      this.showSuccess('Producer account created! Awaiting admin approval.');

      setTimeout(() => {
        window.location.href = '/producer-dashboard.html';
      }, 2000);

    } catch (error) {
      console.error('Registration error:', error);
      if (error.message.includes('already registered')) {
        this.showError(CONFIG.ERROR_MESSAGES.EMAIL_EXISTS);
      } else {
        this.showError(error.message || CONFIG.ERROR_MESSAGES.SERVER_ERROR);
      }
    }
  }

  /**
   * Handle user logout
   */
  async handleLogout(event) {
    if (event) {
      event.preventDefault();
    }

    try {
      await supabase.logoutUser();
      localStorage.removeItem(CONFIG.STORAGE_KEYS.USER);
      localStorage.removeItem(CONFIG.STORAGE_KEYS.CART);
      this.currentUser = null;
      
      this.showSuccess('Logged out successfully');
      
      setTimeout(() => {
        window.location.href = '/index.html';
      }, 1500);
    } catch (error) {
      console.error('Logout error:', error);
      this.showError('Logout failed');
    }
  }

  /**
   * Validate buyer registration
   */
  validateBuyerRegistration(data) {
    if (!data.firstName || !data.firstName.trim()) {
      return { valid: false, error: 'First name is required' };
    }

    if (!data.lastName || !data.lastName.trim()) {
      return { valid: false, error: 'Last name is required' };
    }

    if (!data.email || !data.email.trim()) {
      return { valid: false, error: 'Email is required' };
    }

    if (!this.validateEmail(data.email)) {
      return { valid: false, error: CONFIG.ERROR_MESSAGES.INVALID_EMAIL };
    }

    if (!data.phoneNumber || !data.phoneNumber.trim()) {
      return { valid: false, error: 'Phone number is required' };
    }

    if (!data.password || data.password.length < CONFIG.VALIDATION.PASSWORD_MIN_LENGTH) {
      return { valid: false, error: CONFIG.ERROR_MESSAGES.INVALID_PASSWORD };
    }

    if (data.password !== data.confirmPassword) {
      return { valid: false, error: 'Passwords do not match' };
    }

    if (!data.region) {
      return { valid: false, error: 'Region is required' };
    }

    if (!data.city || !data.city.trim()) {
      return { valid: false, error: 'City is required' };
    }

    return { valid: true };
  }

  /**
   * Validate producer registration
   */
  validateProducerRegistration(data) {
    if (!data.businessName || data.businessName.length < CONFIG.VALIDATION.BUSINESS_NAME_MIN_LENGTH) {
      return { valid: false, error: 'Business name must be at least 3 characters' };
    }

    if (!data.ownerName || !data.ownerName.trim()) {
      return { valid: false, error: 'Owner name is required' };
    }

    if (!data.email || !data.email.trim()) {
      return { valid: false, error: 'Email is required' };
    }

    if (!this.validateEmail(data.email)) {
      return { valid: false, error: CONFIG.ERROR_MESSAGES.INVALID_EMAIL };
    }

    if (!data.phoneNumber || !data.phoneNumber.trim()) {
      return { valid: false, error: 'Phone number is required' };
    }

    if (!data.whatsappNumber || !data.whatsappNumber.trim()) {
      return { valid: false, error: 'WhatsApp number is required' };
    }

    if (!data.password || data.password.length < CONFIG.VALIDATION.PASSWORD_MIN_LENGTH) {
      return { valid: false, error: CONFIG.ERROR_MESSAGES.INVALID_PASSWORD };
    }

    if (data.password !== data.confirmPassword) {
      return { valid: false, error: 'Passwords do not match' };
    }

    if (!data.businessCategory) {
      return { valid: false, error: 'Business category is required' };
    }

    if (!data.region) {
      return { valid: false, error: 'Region is required' };
    }

    if (!data.city || !data.city.trim()) {
      return { valid: false, error: 'City is required' };
    }

    if (!data.businessDescription || !data.businessDescription.trim()) {
      return { valid: false, error: 'Business description is required' };
    }

    return { valid: true };
  }

  /**
   * Validate email format
   */
  validateEmail(email) {
    return CONFIG.VALIDATION.EMAIL_REGEX.test(email);
  }

  /**
   * Update UI for logged-in user
   */
  updateUIForLoggedInUser(user) {
    // Hide login/register buttons
    const authButtons = document.querySelectorAll('.auth-button');
    authButtons.forEach(btn => {
      if (btn.textContent.includes('Login') || btn.textContent.includes('Register')) {
        btn.style.display = 'none';
      }
    });

    // Show logout button and user menu
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.style.display = 'block';
    }

    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
      userMenu.style.display = 'block';
    }

    // Update user name if available
    const userNameElement = document.getElementById('userName');
    if (userNameElement) {
      userNameElement.textContent = user.email || 'User';
    }

    // Update user type if available
    const userTypeElement = document.getElementById('userType');
    if (userTypeElement) {
      userTypeElement.textContent = user.user_type || 'Buyer';
    }

    // Hide auth pages if user is not authenticated properly
    const authPages = ['login.html', 'register.html'];
    const currentPage = window.location.pathname.split('/').pop();
    if (authPages.includes(currentPage) && user) {
      // Redirect logged-in users away from auth pages
      setTimeout(() => {
        window.location.href = '/index.html';
      }, 500);
    }
  }

  /**
   * Update UI for logged-out user
   */
  updateUIForLoggedOutUser() {
    // Show login/register buttons
    const authButtons = document.querySelectorAll('.auth-button');
    authButtons.forEach(btn => {
      if (btn.textContent.includes('Login') || btn.textContent.includes('Register')) {
        btn.style.display = 'inline-block';
      }
    });

    // Hide logout button and user menu
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.style.display = 'none';
    }

    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
      userMenu.style.display = 'none';
    }

    // Redirect to home if accessing protected pages
    const protectedPages = [
      'buyer-dashboard.html',
      'producer-dashboard.html',
      'admin-dashboard.html',
      'profile.html',
      'checkout.html',
    ];
    
    const currentPage = window.location.pathname.split('/').pop();
    if (protectedPages.includes(currentPage)) {
      setTimeout(() => {
        window.location.href = '/login.html';
      }, 500);
    }
  }

  /**
   * Require authentication
   */
  requireAuthentication() {
    const user = CONFIG.getCurrentUser();
    if (!user) {
      window.location.href = '/login.html';
      return false;
    }
    return true;
  }

  /**
   * Require buyer role
   */
  requireBuyerRole() {
    const user = CONFIG.getCurrentUser();
    if (!user || user.user_type !== 'buyer') {
      window.location.href = '/login.html';
      return false;
    }
    return true;
  }

  /**
   * Require producer role
   */
  requireProducerRole() {
    const user = CONFIG.getCurrentUser();
    if (!user || user.user_type !== 'producer') {
      window.location.href = '/login.html';
      return false;
    }
    return true;
  }

  /**
   * Require admin role
   */
  requireAdminRole() {
    const user = CONFIG.getCurrentUser();
    if (!user || user.user_type !== 'admin') {
      window.location.href = '/login.html';
      return false;
    }
    return true;
  }

  /**
   * Show success message
   */
  showSuccess(message) {
    this.showNotification(message, 'success');
  }

  /**
   * Show error message
   */
  showError(message) {
    this.showNotification(message, 'error');
  }

  /**
   * Show loading message
   */
  showLoading(message) {
    this.showNotification(message, 'loading');
  }

  /**
   * Show notification
   */
  showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
      existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);

    // Auto remove
    if (type !== 'loading') {
      setTimeout(() => {
        notification.remove();
      }, 3000);
    }
  }
}

// Initialize auth manager
const authManager = new AuthManager();

// Make it globally available
window.authManager = authManager;
