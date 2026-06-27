// Divine Connect - Utility Functions
// Common helper functions for the application

class Utils {
  /**
   * Format date to readable format
   */
  static formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(date));
  }

  /**
   * Format date and time
   */
  static formatDateTime(date) {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  }

  /**
   * Format currency
   */
  static formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'GHS',
    }).format(amount).replace('GHS', '₵');
  }

  /**
   * Format number with commas
   */
  static formatNumber(number) {
    return new Intl.NumberFormat('en-US').format(number);
  }

  /**
   * Calculate time difference from now
   */
  static timeAgo(date) {
    const now = new Date();
    const diff = now - new Date(date);
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    if (days < 30) return `${Math.floor(days / 7)}w ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    return `${Math.floor(days / 365)}y ago`;
  }

  /**
   * Validate email format
   */
  static isValidEmail(email) {
    return CONFIG.VALIDATION.EMAIL_REGEX.test(email);
  }

  /**
   * Validate phone number
   */
  static isValidPhone(phone) {
    return CONFIG.VALIDATION.PHONE_REGEX.test(phone);
  }

  /**
   * Validate password strength
   */
  static isValidPassword(password) {
    return password.length >= CONFIG.VALIDATION.PASSWORD_MIN_LENGTH &&
           CONFIG.VALIDATION.PASSWORD_REGEX.test(password);
  }

  /**
   * Truncate text to specific length
   */
  static truncate(text, length = 100) {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  }

  /**
   * Capitalize first letter
   */
  static capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  /**
   * Capitalize words
   */
  static capitalizeWords(text) {
    return text.split(' ').map(word => this.capitalize(word)).join(' ');
  }

  /**
   * Slugify text (convert to URL-friendly format)
   */
  static slugify(text) {
    return text.toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /**
   * Generate random ID
   */
  static generateId(length = 10) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  }

  /**
   * Deep clone object
   */
  static deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /**
   * Merge objects
   */
  static mergeObjects(target, source) {
    return { ...target, ...source };
  }

  /**
   * Check if object is empty
   */
  static isEmpty(obj) {
    return Object.keys(obj).length === 0;
  }

  /**
   * Get query parameter from URL
   */
  static getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  }

  /**
   * Get all query parameters
   */
  static getAllQueryParams() {
    const params = {};
    new URLSearchParams(window.location.search).forEach((value, key) => {
      params[key] = value;
    });
    return params;
  }

  /**
   * Set query parameter in URL
   */
  static setQueryParam(param, value) {
    const url = new URL(window.location);
    url.searchParams.set(param, value);
    window.history.pushState({}, '', url);
  }

  /**
   * Copy text to clipboard
   */
  static copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      console.log('Text copied to clipboard');
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  }

  /**
   * Debounce function
   */
  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Throttle function
   */
  static throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  /**
   * Sleep/delay function
   */
  static sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Check if element is in viewport
   */
  static isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  /**
   * Scroll to element
   */
  static scrollToElement(element, smooth = true) {
    element.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  }

  /**
   * Get scroll position
   */
  static getScrollPosition() {
    return {
      x: window.scrollX || window.pageXOffset,
      y: window.scrollY || window.pageYOffset,
    };
  }

  /**
   * Check if device is mobile
   */
  static isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }

  /**
   * Get device type
   */
  static getDeviceType() {
    const width = window.innerWidth;
    if (width < 480) return 'mobile';
    if (width < 768) return 'tablet';
    return 'desktop';
  }

  /**
   * Format file size
   */
  static formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Validate file type
   */
  static isValidFileType(file, allowedTypes) {
    return allowedTypes.includes(file.type);
  }

  /**
   * Validate file size
   */
  static isValidFileSize(file, maxSizeInMB) {
    return file.size <= (maxSizeInMB * 1024 * 1024);
  }

  /**
   * Read file as data URL
   */
  static readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /**
   * Create notification element
   */
  static createNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    if (duration) {
      setTimeout(() => notification.remove(), duration);
    }

    return notification;
  }

  /**
   * Show loading spinner
   */
  static showLoadingSpinner() {
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    spinner.id = 'loadingSpinner';
    document.body.appendChild(spinner);
    return spinner;
  }

  /**
   * Hide loading spinner
   */
  static hideLoadingSpinner() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
      spinner.remove();
    }
  }

  /**
   * Show modal
   */
  static showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
    }
  }

  /**
   * Hide modal
   */
  static hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
    }
  }

  /**
   * Retry function with exponential backoff
   */
  static async retry(fn, maxAttempts = 3, delay = 1000) {
    for (let i = 0; i < maxAttempts; i++) {
      try {
        return await fn();
      } catch (error) {
        if (i === maxAttempts - 1) throw error;
        await this.sleep(delay * Math.pow(2, i));
      }
    }
  }

  /**
   * Cache data in localStorage
   */
  static cacheData(key, data, expirationMinutes = 60) {
    const expirationTime = Date.now() + expirationMinutes * 60 * 1000;
    localStorage.setItem(key, JSON.stringify({
      data,
      expirationTime,
    }));
  }

  /**
   * Get cached data from localStorage
   */
  static getCachedData(key) {
    const cached = localStorage.getItem(key);
    if (!cached) return null;

    const { data, expirationTime } = JSON.parse(cached);
    if (Date.now() > expirationTime) {
      localStorage.removeItem(key);
      return null;
    }

    return data;
  }

  /**
   * Remove cached data
   */
  static removeCachedData(key) {
    localStorage.removeItem(key);
  }

  /**
   * Clear all cache
   */
  static clearAllCache() {
    localStorage.clear();
  }

  /**
   * Export data as JSON
   */
  static exportAsJSON(data, filename) {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'data.json';
    a.click();
  }

  /**
   * Export data as CSV
   */
  static exportAsCSV(data, filename) {
    if (!Array.isArray(data) || data.length === 0) {
      console.error('Invalid data for CSV export');
      return;
    }

    const headers = Object.keys(data[0]);
    const csv = [headers.join(',')];

    data.forEach(item => {
      const values = headers.map(header => {
        const value = item[header];
        return typeof value === 'string' ? `"${value}"` : value;
      });
      csv.push(values.join(','));
    });

    const blob = new Blob([csv.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'data.csv';
    a.click();
  }

  /**
   * Print element
   */
  static printElement(elementId) {
    const printWindow = window.open('', '', 'height=400,width=600');
    const element = document.getElementById(elementId);
    
    if (element) {
      printWindow.document.write('<pre>' + element.innerHTML + '</pre>');
      printWindow.document.close();
      printWindow.print();
    }
  }

  /**
   * Get current timestamp
   */
  static getCurrentTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Compare dates
   */
  static compareDates(date1, date2) {
    const d1 = new Date(date1).getTime();
    const d2 = new Date(date2).getTime();
    
    if (d1 > d2) return 1;
    if (d1 < d2) return -1;
    return 0;
  }

  /**
   * Get date range
   */
  static getDateRange(days) {
    const now = new Date();
    const start = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    return {
      start: start.toISOString().split('T')[0],
      end: now.toISOString().split('T')[0],
    };
  }
}

// Make Utils globally available
window.Utils = Utils;
