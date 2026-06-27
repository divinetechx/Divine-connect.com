// Divine Connect - Products Module
// Handles product display, search, filtering, and management

class ProductsManager {
  constructor() {
    this.products = [];
    this.filteredProducts = [];
    this.currentFilters = {};
    this.itemsPerPage = CONFIG.APP.ITEMS_PER_PAGE;
    this.currentPage = 1;
    this.initializeEventListeners();
  }

  /**
   * Initialize event listeners
   */
  initializeEventListeners() {
    // Search form
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => this.handleSearch(e));
    }

    // Search input (live search)
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.handleLiveSearch(e));
    }

    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
      categoryFilter.addEventListener('change', (e) => this.handleCategoryFilter(e));
    }

    // Price range filter
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    if (priceMin) priceMin.addEventListener('change', () => this.applyFilters());
    if (priceMax) priceMax.addEventListener('change', () => this.applyFilters());

    // Region filter
    const regionFilter = document.getElementById('regionFilter');
    if (regionFilter) {
      regionFilter.addEventListener('change', () => this.applyFilters());
    }

    // Sort filter
    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
      sortFilter.addEventListener('change', () => this.applySorting());
    }

    // Product add form
    const addProductForm = document.getElementById('addProductForm');
    if (addProductForm) {
      addProductForm.addEventListener('submit', (e) => this.handleAddProduct(e));
    }

    // Pagination
    const paginationPrevBtn = document.getElementById('paginationPrev');
    const paginationNextBtn = document.getElementById('paginationNext');
    if (paginationPrevBtn) paginationPrevBtn.addEventListener('click', () => this.previousPage());
    if (paginationNextBtn) paginationNextBtn.addEventListener('click', () => this.nextPage());
  }

  /**
   * Fetch and display products
   */
  async displayProducts() {
    try {
      this.products = await supabase.getProducts();
      this.filteredProducts = [...this.products];
      this.renderProducts();
    } catch (error) {
      console.error('Display products error:', error);
      authManager.showError('Failed to load products');
    }
  }

  /**
   * Render products on page
   */
  renderProducts() {
    const container = document.getElementById('productsContainer');
    if (!container) return;

    // Calculate pagination
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    const paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);

    // Clear container
    container.innerHTML = '';

    if (paginatedProducts.length === 0) {
      container.innerHTML = '<p class="no-results">No products found</p>';
      return;
    }

    // Render each product
    paginatedProducts.forEach(product => {
      const productElement = this.createProductElement(product);
      container.appendChild(productElement);
    });

    // Update pagination
    this.updatePagination();
  }

  /**
   * Create product card element
   */
  createProductElement(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image-wrapper">
        <img src="${product.image_url || '/assets/images/placeholder.png'}" alt="${product.name}" class="product-image" loading="lazy">
        ${product.is_featured ? '<span class="featured-badge">Featured</span>' : ''}
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-category">${product.category_id}</p>
        <div class="product-rating">
          <span class="stars">${this.renderStars(product.rating)}</span>
          <span class="rating-count">(${product.total_reviews})</span>
        </div>
        <p class="product-description">${product.description.substring(0, 100)}...</p>
        <div class="product-price-stock">
          <span class="price">₵${product.price.toFixed(2)}</span>
          <span class="stock ${product.quantity_available > 0 ? 'in-stock' : 'out-of-stock'}">
            ${product.quantity_available > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="productsManager.quickView('${product.id}')">View Details</button>
          <button class="btn btn-secondary" onclick="productsManager.toggleFavorite('${product.id}')">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
    `;

    return card;
  }

  /**
   * Render star rating
   */
  renderStars(rating) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(rating)) {
        stars.push('<i class="fas fa-star"></i>');
      } else if (i < rating) {
        stars.push('<i class="fas fa-star-half-alt"></i>');
      } else {
        stars.push('<i class="far fa-star"></i>');
      }
    }
    return stars.join('');
  }

  /**
   * Handle search
   */
  handleSearch(event) {
    event.preventDefault();
    const searchTerm = document.getElementById('searchInput')?.value || '';
    this.currentFilters.search = searchTerm;
    this.applyFilters();
  }

  /**
   * Handle live search
   */
  handleLiveSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredProducts = this.products.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
    );
    this.currentPage = 1;
    this.renderProducts();
  }

  /**
   * Handle category filter
   */
  handleCategoryFilter(event) {
    const categoryId = event.target.value;
    if (categoryId) {
      this.currentFilters.categoryId = categoryId;
    } else {
      delete this.currentFilters.categoryId;
    }
    this.applyFilters();
  }

  /**
   * Apply all filters
   */
  async applyFilters() {
    try {
      const priceMin = parseFloat(document.getElementById('priceMin')?.value || 0);
      const priceMax = parseFloat(document.getElementById('priceMax')?.value || Infinity);
      const region = document.getElementById('regionFilter')?.value || '';

      const filters = {
        ...this.currentFilters,
        minPrice: priceMin,
        maxPrice: priceMax,
      };

      this.filteredProducts = await supabase.getProducts(filters);

      // Additional client-side filtering
      if (region) {
        this.filteredProducts = this.filteredProducts.filter(p => p.location === region);
      }

      this.currentPage = 1;
      this.renderProducts();
    } catch (error) {
      console.error('Apply filters error:', error);
    }
  }

  /**
   * Apply sorting
   */
  applySorting() {
    const sortOption = document.getElementById('sortFilter')?.value || 'newest';

    switch (sortOption) {
      case 'newest':
        this.filteredProducts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        break;
      case 'price-low':
        this.filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        this.filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        this.filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        this.filteredProducts.sort((a, b) => b.purchase_count - a.purchase_count);
        break;
      default:
        break;
    }

    this.currentPage = 1;
    this.renderProducts();
  }

  /**
   * Quick view product
   */
  quickView(productId) {
    window.location.href = `/product-details.html?id=${productId}`;
  }

  /**
   * Toggle favorite
   */
  async toggleFavorite(productId) {
    const user = CONFIG.getCurrentUser();
    if (!user || user.user_type !== 'buyer') {
      authManager.showError('Please login as a buyer to add favorites');
      return;
    }

    try {
      const buyerProfile = await supabase.getBuyerProfile(user.id);
      const favorites = await supabase.getFavorites(buyerProfile.id);
      const isFavorite = favorites.some(f => f.product_id === productId);

      if (isFavorite) {
        await supabase.removeFromFavorites(buyerProfile.id, productId);
        authManager.showSuccess('Removed from favorites');
      } else {
        await supabase.addToFavorites(buyerProfile.id, productId);
        authManager.showSuccess('Added to favorites');
      }
    } catch (error) {
      console.error('Toggle favorite error:', error);
      authManager.showError('Failed to update favorites');
    }
  }

  /**
   * Handle add product (producer)
   */
  async handleAddProduct(event) {
    event.preventDefault();

    const user = CONFIG.getCurrentUser();
    if (!user || user.user_type !== 'producer') {
      authManager.requireProducerRole();
      return;
    }

    try {
      authManager.showLoading('Adding product...');

      const producerProfile = await supabase.getProducerProfile(user.id);

      const formData = {
        name: document.getElementById('productName')?.value,
        description: document.getElementById('productDescription')?.value,
        categoryId: document.getElementById('productCategory')?.value,
        price: parseFloat(document.getElementById('productPrice')?.value),
        unitType: document.getElementById('productUnit')?.value,
        quantityAvailable: parseInt(document.getElementById('productQuantity')?.value),
        location: document.getElementById('productLocation')?.value,
        sku: document.getElementById('productSKU')?.value,
      };

      // Validation
      if (!formData.name || !formData.description || !formData.categoryId || 
          !formData.price || !formData.unitType || !formData.quantityAvailable) {
        authManager.showError('Please fill in all required fields');
        return;
      }

      // Create product
      const product = await supabase.createProduct({
        ...formData,
        producerId: producerProfile.id,
      });

      // Handle image upload
      const imageInput = document.getElementById('productImage');
      if (imageInput && imageInput.files.length > 0) {
        const file = imageInput.files[0];
        const timestamp = Date.now();
        const filename = `products/${producerProfile.id}/${timestamp}-${file.name}`;
        
        const imageUrl = await supabase.uploadFile('products', filename, file);
        await supabase.addProductImage(product.id, imageUrl, true);
      }

      // Send notification email
      await emailJSService.sendProductAddedNotification({
        producerEmail: producerProfile.email || user.email,
        producerName: producerProfile.business_name,
        productName: formData.name,
        productCategory: formData.categoryId,
      });

      authManager.showSuccess(CONFIG.SUCCESS_MESSAGES.PRODUCT_ADDED);

      // Reset form
      event.target.reset();

      // Redirect to product
      setTimeout(() => {
        window.location.href = `/product-details.html?id=${product.id}`;
      }, 1500);

    } catch (error) {
      console.error('Add product error:', error);
      authManager.showError(error.message || CONFIG.ERROR_MESSAGES.SERVER_ERROR);
    }
  }

  /**
   * Update pagination
   */
  updatePagination() {
    const totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    const pageInfo = document.getElementById('pageInfo');

    if (pageInfo) {
      pageInfo.textContent = `Page ${this.currentPage} of ${totalPages}`;
    }

    const prevBtn = document.getElementById('paginationPrev');
    const nextBtn = document.getElementById('paginationNext');

    if (prevBtn) prevBtn.disabled = this.currentPage === 1;
    if (nextBtn) nextBtn.disabled = this.currentPage === totalPages;
  }

  /**
   * Next page
   */
  nextPage() {
    const totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    if (this.currentPage < totalPages) {
      this.currentPage++;
      this.renderProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /**
   * Previous page
   */
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.renderProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /**
   * Display featured products
   */
  async displayFeaturedProducts() {
    try {
      const featured = await supabase.getFeaturedProducts();
      const container = document.getElementById('featuredProductsContainer');

      if (!container) return;

      container.innerHTML = '';

      if (featured.length === 0) {
        container.innerHTML = '<p>No featured products available</p>';
        return;
      }

      featured.forEach(product => {
        const element = this.createProductElement(product);
        container.appendChild(element);
      });
    } catch (error) {
      console.error('Display featured products error:', error);
    }
  }

  /**
   * Get product by ID
   */
  async getProductById(productId) {
    try {
      return await supabase.getProductById(productId);
    } catch (error) {
      console.error('Get product error:', error);
      return null;
    }
  }

  /**
   * Update product
   */
  async updateProduct(productId, updates) {
    try {
      const user = CONFIG.getCurrentUser();
      if (!user || user.user_type !== 'producer') {
        authManager.requireProducerRole();
        return false;
      }

      authManager.showLoading('Updating product...');

      await supabase.updateProduct(productId, updates);

      authManager.showSuccess(CONFIG.SUCCESS_MESSAGES.PRODUCT_UPDATED);
      return true;
    } catch (error) {
      console.error('Update product error:', error);
      authManager.showError(error.message || CONFIG.ERROR_MESSAGES.SERVER_ERROR);
      return false;
    }
  }

  /**
   * Delete product
   */
  async deleteProduct(productId) {
    try {
      const user = CONFIG.getCurrentUser();
      if (!user || user.user_type !== 'producer') {
        authManager.requireProducerRole();
        return false;
      }

      if (!confirm('Are you sure you want to delete this product?')) {
        return false;
      }

      authManager.showLoading('Deleting product...');

      const success = await supabase.deleteProduct(productId);

      if (success) {
        authManager.showSuccess(CONFIG.SUCCESS_MESSAGES.PRODUCT_DELETED);
        return true;
      } else {
        authManager.showError('Failed to delete product');
        return false;
      }
    } catch (error) {
      console.error('Delete product error:', error);
      authManager.showError(error.message || CONFIG.ERROR_MESSAGES.SERVER_ERROR);
      return false;
    }
  }
}

// Initialize products manager
const productsManager = new ProductsManager();

// Make it globally available
window.productsManager = productsManager;
