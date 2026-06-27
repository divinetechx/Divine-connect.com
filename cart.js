// Divine Connect - Cart Management Module
// Handles shopping cart operations

class CartManager {
  constructor() {
    this.cartItems = [];
    this.initializeEventListeners();
    this.loadCart();
  }

  /**
   * Initialize event listeners
   */
  initializeEventListeners() {
    // Add to cart button
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', (e) => this.handleAddToCart(e));
    }

    // Cart quantity input
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
      quantityInput.addEventListener('change', () => this.updateAddToCartButton());
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', (e) => this.handleCheckout(e));
    }

    // Continue shopping button
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    if (continueShoppingBtn) {
      continueShoppingBtn.addEventListener('click', () => {
        window.location.href = '/products.html';
      });
    }

    // Clear cart button
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', () => this.clearCart());
    }
  }

  /**
   * Load cart from localStorage
   */
  loadCart() {
    const savedCart = localStorage.getItem(CONFIG.STORAGE_KEYS.CART);
    if (savedCart) {
      this.cartItems = JSON.parse(savedCart);
    } else {
      this.cartItems = [];
    }
    this.updateCartDisplay();
  }

  /**
   * Save cart to localStorage
   */
  saveCart() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.CART, JSON.stringify(this.cartItems));
  }

  /**
   * Handle add to cart
   */
  async handleAddToCart(event) {
    event.preventDefault();

    const productId = document.getElementById('productId')?.value;
    const quantity = parseInt(document.getElementById('quantity')?.value || 1);

    if (!productId || quantity < 1) {
      authManager.showError('Invalid product or quantity');
      return;
    }

    try {
      authManager.showLoading('Adding to cart...');

      // Get product details
      const product = await supabase.getProductById(productId);
      if (!product) {
        authManager.showError('Product not found');
        return;
      }

      // Check stock
      if (product.quantity_available < quantity) {
        authManager.showError(`Only ${product.quantity_available} items available`);
        return;
      }

      // Add to cart
      const existingItem = this.cartItems.find(item => item.id === productId);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        this.cartItems.push({
          id: productId,
          name: product.name,
          price: product.price,
          quantity: quantity,
          producerId: product.producer_id,
          unitType: product.unit_type,
          image: product.image_url || '/assets/images/placeholder.png',
        });
      }

      this.saveCart();
      this.updateCartDisplay();

      authManager.showSuccess(CONFIG.SUCCESS_MESSAGES.FAVORITES_UPDATED);

      // Show cart mini view
      this.showCartNotification();
    } catch (error) {
      console.error('Add to cart error:', error);
      authManager.showError('Failed to add to cart');
    }
  }

  /**
   * Remove item from cart
   */
  removeFromCart(productId) {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.saveCart();
    this.updateCartDisplay();
    authManager.showSuccess('Item removed from cart');
  }

  /**
   * Update item quantity
   */
  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const item = this.cartItems.find(i => i.id === productId);
    if (item) {
      item.quantity = quantity;
      this.saveCart();
      this.updateCartDisplay();
    }
  }

  /**
   * Clear cart
   */
  clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
      this.cartItems = [];
      this.saveCart();
      this.updateCartDisplay();
      authManager.showSuccess('Cart cleared');
    }
  }

  /**
   * Update cart display
   */
  updateCartDisplay() {
    // Update cart count
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
      cartCount.textContent = this.cartItems.length;
    }

    // Render cart items
    const cartContainer = document.getElementById('cartItemsContainer');
    if (cartContainer) {
      this.renderCartItems(cartContainer);
    }

    // Update totals
    this.updateCartTotals();

    // Update add to cart button state
    this.updateAddToCartButton();
  }

  /**
   * Render cart items
   */
  renderCartItems(container) {
    container.innerHTML = '';

    if (this.cartItems.length === 0) {
      container.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p><a href="/products.html" class="btn btn-primary">Continue Shopping</a></div>';
      return;
    }

    this.cartItems.forEach(item => {
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
          <h3>${item.name}</h3>
          <p class="price">₵${item.price.toFixed(2)} × ${item.quantity}</p>
          <p class="subtotal">Subtotal: ₵${(item.price * item.quantity).toFixed(2)}</p>
        </div>
        <div class="cart-item-controls">
          <input type="number" min="1" value="${item.quantity}" onchange="cartManager.updateQuantity('${item.id}', this.value)" class="quantity-input">
          <button class="btn btn-danger" onclick="cartManager.removeFromCart('${item.id}')">Remove</button>
        </div>
      `;
      container.appendChild(cartItem);
    });
  }

  /**
   * Update cart totals
   */
  updateCartTotals() {
    const subtotal = this.getSubtotal();
    const tax = subtotal * (CONFIG.PAYMENT.TAX_PERCENTAGE / 100);
    const shipping = CONFIG.PAYMENT.SHIPPING_COST;
    const total = subtotal + tax + shipping;

    // Update display
    const subtotalElement = document.getElementById('cartSubtotal');
    if (subtotalElement) {
      subtotalElement.textContent = CONFIG.formatCurrency(subtotal);
    }

    const taxElement = document.getElementById('cartTax');
    if (taxElement) {
      taxElement.textContent = CONFIG.formatCurrency(tax);
    }

    const shippingElement = document.getElementById('cartShipping');
    if (shippingElement) {
      shippingElement.textContent = CONFIG.formatCurrency(shipping);
    }

    const totalElement = document.getElementById('cartTotal');
    if (totalElement) {
      totalElement.textContent = CONFIG.formatCurrency(total);
    }

    // Update checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
      checkoutBtn.disabled = this.cartItems.length === 0;
    }
  }

  /**
   * Get cart subtotal
   */
  getSubtotal() {
    return this.cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }

  /**
   * Get cart total
   */
  getTotal() {
    const subtotal = this.getSubtotal();
    const tax = subtotal * (CONFIG.PAYMENT.TAX_PERCENTAGE / 100);
    const shipping = CONFIG.PAYMENT.SHIPPING_COST;
    return subtotal + tax + shipping;
  }

  /**
   * Handle checkout
   */
  async handleCheckout(event) {
    event.preventDefault();

    const user = CONFIG.getCurrentUser();
    if (!user) {
      authManager.showError('Please login to checkout');
      setTimeout(() => {
        window.location.href = '/login.html';
      }, 1500);
      return;
    }

    if (user.user_type !== 'buyer') {
      authManager.showError('Only buyers can checkout');
      return;
    }

    if (this.cartItems.length === 0) {
      authManager.showError('Your cart is empty');
      return;
    }

    try {
      authManager.showLoading('Processing checkout...');

      const buyerProfile = await supabase.getBuyerProfile(user.id);
      if (!buyerProfile) {
        authManager.showError('Buyer profile not found');
        return;
      }

      // Process each item in cart
      for (const item of this.cartItems) {
        const product = await supabase.getProductById(item.id);
        const producer = await supabase.getProducerProfile(product.producer_id);

        // Create order
        const order = await supabase.createOrder({
          buyerId: buyerProfile.id,
          producerId: product.producer_id,
          productId: item.id,
          quantity: item.quantity,
          unitPrice: item.price,
          totalAmount: item.price * item.quantity,
        });

        // Send emails
        await emailJSService.sendOrderConfirmationToBuyer({
          buyerEmail: user.email,
          buyerName: `${buyerProfile.first_name} ${buyerProfile.last_name}`,
          productName: product.name,
          quantity: item.quantity,
          unitPrice: product.price,
          totalAmount: item.price * item.quantity,
          producerName: producer.business_name,
          producerLocation: `${producer.city}, ${producer.region}`,
          producerWhatsapp: producer.whatsapp_number,
          orderId: order.id,
        });

        await emailJSService.sendOrderConfirmationToProducer({
          producerEmail: producer.email,
          producerName: producer.business_name,
          buyerName: `${buyerProfile.first_name} ${buyerProfile.last_name}`,
          buyerEmail: user.email,
          buyerPhone: buyerProfile.phone_number,
          productName: product.name,
          quantity: item.quantity,
          unitPrice: product.price,
          totalAmount: item.price * item.quantity,
          orderId: order.id,
        });

        // Create notification
        await supabase.createNotification({
          userId: producer.user_id,
          title: 'New Order',
          message: `New order for ${product.name}`,
          type: 'order',
          entityId: order.id,
          entityType: 'order',
        });

        // Open WhatsApp for first item
        if (item === this.cartItems[0]) {
          const message = whatsappIntegration.generateWhatsAppMessage(product, buyerProfile, item.quantity);
          setTimeout(() => {
            whatsappIntegration.openWhatsApp(producer.whatsapp_number, message);
          }, 1000);
        }
      }

      // Clear cart
      this.clearCart();

      authManager.showSuccess('Order placed successfully!');

      setTimeout(() => {
        window.location.href = '/buyer-dashboard.html';
      }, 2000);

    } catch (error) {
      console.error('Checkout error:', error);
      authManager.showError(error.message || 'Checkout failed');
    }
  }

  /**
   * Show cart notification
   */
  showCartNotification() {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <p>Item added to cart!</p>
        <a href="/cart.html" class="btn btn-small">View Cart</a>
      </div>
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  /**
   * Update add to cart button
   */
  updateAddToCartButton() {
    const addBtn = document.getElementById('addToCartBtn');
    const quantityInput = document.getElementById('quantity');

    if (addBtn && quantityInput) {
      const quantity = parseInt(quantityInput.value || 1);
      addBtn.disabled = quantity < 1;
    }
  }

  /**
   * Get cart items count
   */
  getCartItemsCount() {
    return this.cartItems.length;
  }

  /**
   * Get cart items
   */
  getCartItems() {
    return this.cartItems;
  }

  /**
   * Check if product in cart
   */
  isProductInCart(productId) {
    return this.cartItems.some(item => item.id === productId);
  }
}

// Initialize cart manager
const cartManager = new CartManager();

// Make it globally available
window.cartManager = cartManager;
