// Divine Connect - WhatsApp Integration
// Handles WhatsApp purchase workflow and communication

class WhatsAppIntegration {
  constructor() {
    this.whatsappAPIUrl = 'https://api.whatsapp.com/send';
  }

  /**
   * Generate WhatsApp message
   */
  generateWhatsAppMessage(product, buyer, quantity) {
    const message = `Hello,\n\nI am interested in purchasing the following product from Divine Connect:\n\nProduct Name: ${product.name}\nPrice: ₵${product.price.toFixed(2)}\nQuantity: ${quantity}\nUnit Type: ${product.unitType}\n\nBuyer Name: ${buyer.firstName} ${buyer.lastName}\nBuyer Phone: ${buyer.phoneNumber}\nBuyer Email: ${buyer.email}\n\nPlease provide payment and delivery details.\n\nThank you.`;
    
    return message;
  }

  /**
   * Encode message for URL
   */
  encodeMessage(message) {
    return encodeURIComponent(message);
  }

  /**
   * Open WhatsApp with message
   */
  openWhatsApp(phoneNumber, message) {
    try {
      const encodedMessage = this.encodeMessage(message);
      // Remove spaces and special characters from phone number
      const cleanPhone = phoneNumber.replace(/[\s\-\(\)]/g, '');
      
      // Add country code if not present
      let finalPhone = cleanPhone;
      if (!cleanPhone.startsWith('+')) {
        finalPhone = '+233' + cleanPhone.replace(/^0/, ''); // Ghana country code
      }

      const whatsappUrl = `${this.whatsappAPIUrl}?phone=${finalPhone}&text=${encodedMessage}`;
      
      // Open in new window
      window.open(whatsappUrl, '_blank');
      
      return true;
    } catch (error) {
      console.error('Open WhatsApp error:', error);
      return false;
    }
  }

  /**
   * Handle product purchase
   */
  async handleProductPurchase(productId, quantity) {
    try {
      // Get current user
      const user = CONFIG.getCurrentUser();
      if (!user) {
        authManager.showError('Please login to make a purchase');
        setTimeout(() => {
          window.location.href = '/login.html';
        }, 1500);
        return false;
      }

      // Check if buyer
      if (user.user_type !== 'buyer') {
        authManager.showError('Only buyers can purchase products');
        return false;
      }

      authManager.showLoading('Processing purchase...');

      // Get product details
      const product = await supabase.getProductById(productId);
      if (!product) {
        authManager.showError('Product not found');
        return false;
      }

      // Check stock
      if (product.quantity_available < quantity) {
        authManager.showError(`Only ${product.quantity_available} items available`);
        return false;
      }

      // Get buyer profile
      const buyerProfile = await supabase.getBuyerProfile(user.id);
      if (!buyerProfile) {
        authManager.showError('Buyer profile not found');
        return false;
      }

      // Get producer details
      const producer = await supabase.getProducerProfile(product.producer_id);
      if (!producer) {
        authManager.showError('Producer not found');
        return false;
      }

      // Create order
      const orderData = {
        buyerId: buyerProfile.id,
        producerId: product.producer_id,
        productId: productId,
        quantity: quantity,
        unitPrice: product.price,
        totalAmount: product.price * quantity,
        notes: '',
      };

      const order = await supabase.createOrder(orderData);

      // Send confirmation emails
      await emailJSService.sendOrderConfirmationToBuyer({
        buyerEmail: buyerProfile.email || user.email,
        buyerName: `${buyerProfile.first_name} ${buyerProfile.last_name}`,
        productName: product.name,
        quantity: quantity,
        unitPrice: product.price,
        totalAmount: product.price * quantity,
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
        quantity: quantity,
        unitPrice: product.price,
        totalAmount: product.price * quantity,
        orderId: order.id,
      });

      // Create notification for producer
      await supabase.createNotification({
        userId: producer.user_id,
        title: 'New Order',
        message: `New order for ${product.name} from ${buyerProfile.first_name}`,
        type: 'order',
        entityId: order.id,
        entityType: 'order',
      });

      authManager.showSuccess('Order created! Opening WhatsApp...');

      // Generate WhatsApp message
      const message = this.generateWhatsAppMessage(product, buyerProfile, quantity);

      // Wait a moment then open WhatsApp
      setTimeout(() => {
        this.openWhatsApp(producer.whatsapp_number, message);
        
        // Redirect to order page
        setTimeout(() => {
          window.location.href = `/product-details.html?id=${productId}`;
        }, 2000);
      }, 1500);

      return true;
    } catch (error) {
      console.error('Purchase error:', error);
      authManager.showError(error.message || 'Purchase failed');
      return false;
    }
  }

  /**
   * Handle direct message to producer
   */
  async sendDirectMessage(producerId, message) {
    try {
      // Get producer details
      const producer = await supabase.getProducerProfile(producerId);
      if (!producer) {
        authManager.showError('Producer not found');
        return false;
      }

      // Get current user
      const user = CONFIG.getCurrentUser();
      const finalMessage = `${message}\n\nFrom: ${user?.email || 'Anonymous'}`;

      // Open WhatsApp
      this.openWhatsApp(producer.whatsapp_number, finalMessage);

      return true;
    } catch (error) {
      console.error('Send message error:', error);
      authManager.showError('Failed to open WhatsApp');
      return false;
    }
  }

  /**
   * Format phone number for WhatsApp
   */
  formatPhoneNumber(phoneNumber) {
    // Remove all non-numeric characters
    const cleaned = phoneNumber.replace(/\D/g, '');
    
    // Add Ghana country code if needed
    if (cleaned.startsWith('0')) {
      return '+233' + cleaned.substring(1);
    } else if (cleaned.length === 9) {
      return '+233' + cleaned;
    } else if (cleaned.startsWith('233')) {
      return '+' + cleaned;
    } else {
      return '+233' + cleaned;
    }
  }

  /**
   * Check if phone is valid WhatsApp
   */
  isValidWhatsAppNumber(phoneNumber) {
    const cleaned = phoneNumber.replace(/\D/g, '');
    return cleaned.length >= 9 && cleaned.length <= 15;
  }

  /**
   * Share product on WhatsApp
   */
  shareProductOnWhatsApp(product) {
    const message = `Check out this amazing product on Divine Connect:\n\n*${product.name}*\n💰 Price: ₵${product.price.toFixed(2)}\n📦 Unit: ${product.unitType}\n\nVisit Divine Connect to learn more!`;
    const encodedMessage = this.encodeMessage(message);
    const whatsappUrl = `${this.whatsappAPIUrl}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  }

  /**
   * Create WhatsApp business link
   */
  createBusinessLink(phoneNumber, message = '') {
    const cleanPhone = this.formatPhoneNumber(phoneNumber);
    const encodedMessage = this.encodeMessage(message);
    return `${this.whatsappAPIUrl}?phone=${cleanPhone}&text=${encodedMessage}`;
  }

  /**
   * Handle bulk WhatsApp notification (for admin)
   */
  async sendBulkWhatsAppNotification(phoneNumbers, message) {
    try {
      const promises = phoneNumbers.map(phone => {
        return new Promise((resolve) => {
          setTimeout(() => {
            this.openWhatsApp(phone, message);
            resolve(true);
          }, 1000);
        });
      });

      await Promise.all(promises);
      return true;
    } catch (error) {
      console.error('Bulk notification error:', error);
      return false;
    }
  }
}

// Initialize WhatsApp integration
const whatsappIntegration = new WhatsAppIntegration();

// Make it globally available
window.whatsappIntegration = whatsappIntegration;
