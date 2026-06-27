// Divine Connect - EmailJS Service Module
// Handles all email notifications

class EmailJSService {
  constructor() {
    this.initializeEmailJS();
  }

  /**
   * Initialize EmailJS
   */
  initializeEmailJS() {
    if (typeof emailjs !== 'undefined') {
      emailjs.init(CONFIG.EMAILJS.PUBLIC_KEY);
    }
  }

  /**
   * Send buyer registration email
   */
  async sendBuyerRegistrationEmail(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        CONFIG.EMAILJS.TEMPLATE_IDS.BUYER_REGISTRATION,
        {
          to_email: data.email,
          buyer_name: `${data.firstName} ${data.lastName}`,
          first_name: data.firstName,
          subject: 'Welcome to Divine Connect',
        }
      );

      console.log('Buyer registration email sent:', response);
      return true;
    } catch (error) {
      console.error('Send buyer registration email error:', error);
      return false;
    }
  }

  /**
   * Send producer registration email
   */
  async sendProducerRegistrationEmail(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        CONFIG.EMAILJS.TEMPLATE_IDS.PRODUCER_REGISTRATION,
        {
          to_email: data.email,
          business_name: data.businessName,
          owner_name: data.ownerName,
          subject: 'Welcome to Divine Connect Producer Network',
        }
      );

      console.log('Producer registration email sent:', response);
      return true;
    } catch (error) {
      console.error('Send producer registration email error:', error);
      return false;
    }
  }

  /**
   * Send order confirmation to buyer
   */
  async sendOrderConfirmationToBuyer(orderData) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        CONFIG.EMAILJS.TEMPLATE_IDS.ORDER_CONFIRMATION_BUYER,
        {
          to_email: orderData.buyerEmail,
          buyer_name: orderData.buyerName,
          product_name: orderData.productName,
          quantity: orderData.quantity,
          unit_price: CONFIG.formatCurrency(orderData.unitPrice),
          total_amount: CONFIG.formatCurrency(orderData.totalAmount),
          producer_name: orderData.producerName,
          producer_location: orderData.producerLocation,
          producer_whatsapp: orderData.producerWhatsapp,
          purchase_date: CONFIG.formatDate(new Date()),
          order_id: orderData.orderId,
          subject: `Order Confirmation - ${orderData.productName}`,
        }
      );

      console.log('Order confirmation email sent to buyer:', response);
      return true;
    } catch (error) {
      console.error('Send order confirmation email to buyer error:', error);
      return false;
    }
  }

  /**
   * Send order confirmation to producer
   */
  async sendOrderConfirmationToProducer(orderData) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        CONFIG.EMAILJS.TEMPLATE_IDS.ORDER_CONFIRMATION_PRODUCER,
        {
          to_email: orderData.producerEmail,
          producer_name: orderData.producerName,
          buyer_name: orderData.buyerName,
          buyer_email: orderData.buyerEmail,
          buyer_phone: orderData.buyerPhone,
          product_name: orderData.productName,
          quantity: orderData.quantity,
          unit_price: CONFIG.formatCurrency(orderData.unitPrice),
          total_amount: CONFIG.formatCurrency(orderData.totalAmount),
          purchase_date: CONFIG.formatDate(new Date()),
          order_id: orderData.orderId,
          subject: `New Order - ${orderData.productName}`,
        }
      );

      console.log('Order confirmation email sent to producer:', response);
      return true;
    } catch (error) {
      console.error('Send order confirmation email to producer error:', error);
      return false;
    }
  }

  /**
   * Send product added notification to producer
   */
  async sendProductAddedNotification(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        CONFIG.EMAILJS.TEMPLATE_IDS.PRODUCT_ADDED,
        {
          to_email: data.producerEmail,
          producer_name: data.producerName,
          product_name: data.productName,
          product_category: data.productCategory,
          subject: `Product Added - ${data.productName}`,
        }
      );

      console.log('Product added notification sent:', response);
      return true;
    } catch (error) {
      console.error('Send product added notification error:', error);
      return false;
    }
  }

  /**
   * Send new inquiry notification
   */
  async sendNewInquiryNotification(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        CONFIG.EMAILJS.TEMPLATE_IDS.NEW_INQUIRY,
        {
          to_email: data.receiverEmail,
          receiver_name: data.receiverName,
          sender_name: data.senderName,
          sender_email: data.senderEmail,
          product_name: data.productName,
          message: data.message,
          subject: `New Inquiry - ${data.productName}`,
        }
      );

      console.log('New inquiry notification sent:', response);
      return true;
    } catch (error) {
      console.error('Send new inquiry notification error:', error);
      return false;
    }
  }

  /**
   * Send order status update notification
   */
  async sendOrderStatusUpdate(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        CONFIG.EMAILJS.TEMPLATE_IDS.ORDER_STATUS_UPDATE,
        {
          to_email: data.buyerEmail,
          buyer_name: data.buyerName,
          product_name: data.productName,
          order_status: data.orderStatus,
          estimated_delivery: data.estimatedDelivery || 'TBD',
          order_id: data.orderId,
          subject: `Order Status Update - ${data.orderStatus}`,
        }
      );

      console.log('Order status update email sent:', response);
      return true;
    } catch (error) {
      console.error('Send order status update error:', error);
      return false;
    }
  }

  /**
   * Send password reset email
   */
  async sendPasswordResetEmail(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        'password_reset_template', // Template ID
        {
          to_email: data.email,
          user_name: data.name,
          reset_link: data.resetLink,
          subject: 'Password Reset Request',
        }
      );

      console.log('Password reset email sent:', response);
      return true;
    } catch (error) {
      console.error('Send password reset email error:', error);
      return false;
    }
  }

  /**
   * Send contact form submission email
   */
  async sendContactFormEmail(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        'contact_form_template', // Template ID
        {
          from_email: data.email,
          from_name: data.name,
          to_email: 'support@divineconnect.com',
          message: data.message,
          phone: data.phone,
          subject: `Contact Form Submission - ${data.subject}`,
        }
      );

      console.log('Contact form email sent:', response);
      return true;
    } catch (error) {
      console.error('Send contact form email error:', error);
      return false;
    }
  }

  /**
   * Send producer approval notification
   */
  async sendProducerApprovalEmail(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        'producer_approval_template', // Template ID
        {
          to_email: data.email,
          producer_name: data.producerName,
          business_name: data.businessName,
          status: data.status, // 'approved' or 'rejected'
          reason: data.reason || '',
          dashboard_link: 'https://divineconnect.com/producer-dashboard',
          subject: `Producer Account ${data.status === 'approved' ? 'Approved' : 'Status Update'}`,
        }
      );

      console.log('Producer approval email sent:', response);
      return true;
    } catch (error) {
      console.error('Send producer approval email error:', error);
      return false;
    }
  }

  /**
   * Send review notification to producer
   */
  async sendReviewNotification(data) {
    try {
      const response = await emailjs.send(
        CONFIG.EMAILJS.SERVICE_ID,
        'review_notification_template', // Template ID
        {
          to_email: data.producerEmail,
          producer_name: data.producerName,
          buyer_name: data.buyerName,
          product_name: data.productName,
          rating: data.rating,
          review_comment: data.reviewComment,
          subject: `New Review on ${data.productName}`,
        }
      );

      console.log('Review notification email sent:', response);
      return true;
    } catch (error) {
      console.error('Send review notification email error:', error);
      return false;
    }
  }

  /**
   * Send bulk email notification
   */
  async sendBulkNotification(emails, templateData) {
    try {
      const promises = emails.map(email => {
        return emailjs.send(
          CONFIG.EMAILJS.SERVICE_ID,
          templateData.templateId,
          {
            ...templateData,
            to_email: email,
          }
        );
      });

      await Promise.all(promises);
      console.log(`Bulk notification sent to ${emails.length} recipients`);
      return true;
    } catch (error) {
      console.error('Send bulk notification error:', error);
      return false;
    }
  }
}

// Initialize EmailJS service
const emailJSService = new EmailJSService();

// Make it globally available
window.emailJSService = emailJSService;
