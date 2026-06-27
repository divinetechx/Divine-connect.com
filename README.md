# Divine Connect - E-Commerce Marketplace

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-Proprietary-red)
![Status](https://img.shields.io/badge/status-Production%20Ready-green)

Divine Connect is a professional, modern e-commerce marketplace platform designed to connect local producers, farmers, manufacturers, artisans, and suppliers in Ghana directly with buyers. The platform facilitates commerce while maintaining a focus on direct communication and transparent pricing.

## 🌟 Features

### For Buyers
- ✅ User registration and authentication with email verification
- ✅ Browse products by multiple categories
- ✅ Advanced search and filtering by price, region, and category
- ✅ View detailed producer profiles and ratings
- ✅ Add products to cart and wishlist
- ✅ Direct WhatsApp communication with producers
- ✅ Order history and tracking
- ✅ Product reviews and ratings
- ✅ Email notifications for purchases
- ✅ Comprehensive buyer dashboard
- ✅ Favorites management
- ✅ Responsive design for all devices

### For Producers
- ✅ Business registration and verification
- ✅ Comprehensive producer profile management
- ✅ Unlimited product listing with images
- ✅ Inventory management
- ✅ Order management system
- ✅ Detailed analytics dashboard
- ✅ Buyer inquiry management
- ✅ Email and in-app notifications
- ✅ Rating and review management
- ✅ Direct WhatsApp integration for buyer communication
- ✅ Product performance metrics
- ✅ Business analytics

### For Administrators
- ✅ Complete user management system
- ✅ Producer approval workflow
- ✅ Product moderation
- ✅ Category management
- ✅ Order management
- ✅ Analytics and reporting
- ✅ User report handling
- ✅ System monitoring

## 🛠 Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern responsive styling with CSS variables
- **Vanilla JavaScript** - No frameworks, pure JavaScript
- **Font Awesome** - Icon library
- **AOS** - Scroll animations
- **Chart.js** - Data visualization

### Backend & Database
- **Supabase** - PostgreSQL database
- **Supabase Auth** - User authentication
- **Supabase Storage** - File uploads
- **Row Level Security** - Database-level security

### Email & Communication
- **EmailJS** - Email notifications
- **WhatsApp API** - Direct messaging integration
- **Google Maps API** - Location services

## 📋 Project Structure

```
divine-connect/
│
├── index.html                 # Home page
├── login.html                 # Login page
├── register.html              # Registration page
├── products.html              # Products listing
├── product-details.html       # Single product page
├── cart.html                  # Shopping cart
├── checkout.html              # Checkout page
├── profile.html               # User profile
├── favorites.html             # Saved favorites
│
├── buyer-dashboard.html       # Buyer dashboard
├── producer-dashboard.html    # Producer dashboard
├── admin-dashboard.html       # Admin panel
│
├── css/
│   ├── style.css              # Main stylesheet
│   ├── responsive.css         # Responsive styles
│   └── animations.css         # Animation definitions
│
├── js/
│   ├── config.js              # Configuration
│   ├── auth.js                # Authentication
│   ├── supabase.js            # Database client
│   ├── products.js            # Product management
│   ├── cart.js                # Cart management
│   ├── emailjs-service.js     # Email service
│   ├── whatsapp.js            # WhatsApp integration
│   ├── utils.js               # Utility functions
│   └── dashboard.js           # Dashboard functions
│
├── database/
│   └── schema.sql             # Database schema
│
├── docs/
│   ├── SETUP_GUIDE.md         # Setup instructions
│   ├── DATABASE.md            # Database documentation
│   └── API.md                 # API documentation
│
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Supabase account
- EmailJS account
- Google Maps API key
- Code editor (VS Code recommended)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/divine-connect.git
cd divine-connect
```

2. **Configure Supabase**
   - Create project at https://supabase.com
   - Run database schema from `database/schema.sql`
   - Get your API credentials

3. **Configure EmailJS**
   - Create account at https://www.emailjs.com
   - Create email templates
   - Get your service ID and public key

4. **Update configuration**
   - Edit `config.js` with your credentials
   - Replace placeholder values with actual API keys

5. **Run locally**
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

6. **Open in browser**
```
http://localhost:8000
```

### Testing

**Create Test Accounts:**

Buyer Account:
- Email: buyer@test.com
- Password: TestPassword123!

Producer Account:
- Email: producer@test.com
- Password: TestPassword123!
- Business: Test Farm
- WhatsApp: +233123456789

## 📱 Key Pages

### Public Pages
- **Home Page** (`index.html`) - Featured products, categories, testimonials
- **Products** (`products.html`) - Search, filter, browse all products
- **Login** (`login.html`) - User authentication
- **Register** (`register.html`) - Buyer and producer registration

### Protected Pages (Require Login)
- **Product Details** (`product-details.html`) - Full product information
- **Cart** (`cart.html`) - Shopping cart management
- **Checkout** (`checkout.html`) - Order completion
- **Profile** (`profile.html`) - User profile management
- **Favorites** (`favorites.html`) - Saved products

### Dashboard Pages
- **Buyer Dashboard** (`buyer-dashboard.html`) - Orders, favorites, profile
- **Producer Dashboard** (`producer-dashboard.html`) - Products, orders, analytics
- **Admin Dashboard** (`admin-dashboard.html`) - System management

## 🔐 Security Features

- **Row Level Security (RLS)** - Database-level access control
- **Supabase Authentication** - Secure user management
- **Email Verification** - Confirm user identities
- **Producer Approval** - Admin verification before listing
- **Input Validation** - Client and server-side validation
- **HTTPS/SSL** - Encrypted communications
- **CORS Protection** - Cross-origin request validation
- **XSS Prevention** - Output sanitization
- **CSRF Protection** - State-changing request validation

## 💳 Payment Model

**Note:** Divine Connect does NOT process payments online.

Instead:
1. Buyer selects product and adds to cart
2. Buyer initiates purchase
3. WhatsApp opens automatically with producer
4. Buyer and producer negotiate payment/delivery directly
5. Payment methods handled between parties (Mobile money, bank transfer, cash on delivery, etc.)

This approach:
- Maintains direct producer-buyer relationships
- Reduces transaction fees
- Allows local payment preferences
- Builds community trust

## 📧 Email Notifications

The system automatically sends:

**To Buyers:**
- Registration confirmation
- Order confirmation
- Order status updates
- Review reminders

**To Producers:**
- Registration confirmation
- New order notifications
- Inquiry notifications
- Review notifications

**To Admins:**
- Producer approval requests
- Reported listings
- System alerts

## 🗺 Ghana Regions Supported

- Ashanti
- Brong Ahafo
- Central
- Eastern
- Greater Accra
- Northern
- Savanna
- Upper East
- Upper West
- Volta
- Western
- Western North
- Ahafo
- Bono East
- North East
- Oti

## 📊 Product Categories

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

## 🎨 Design Philosophy

Divine Connect features:
- **Professional Design** - Clean, modern marketplace aesthetic
- **Responsive Layout** - Perfect on desktop, tablet, and mobile
- **Fast Performance** - Optimized images and caching
- **Accessibility** - WCAG compliance and keyboard navigation
- **User-Friendly** - Intuitive navigation and clear CTAs
- **No Emojis/Stickers** - Professional presentation
- **Smooth Animations** - AOS scroll animations
- **Dark Mode Support** - CSS media queries

## 🔧 Configuration

Edit `config.js` to customize:

```javascript
// Supabase
SUPABASE.URL = 'your-url'
SUPABASE.ANON_KEY = 'your-key'

// EmailJS
EMAILJS.SERVICE_ID = 'your-service-id'
EMAILJS.PUBLIC_KEY = 'your-public-key'

// Google Maps
GOOGLE_MAPS.API_KEY = 'your-api-key'

// Payment settings
PAYMENT.CURRENCY = 'GHS'
PAYMENT.TAX_PERCENTAGE = 0

// App settings
APP.NAME = 'Divine Connect'
APP.ITEMS_PER_PAGE = 12
```

## 📖 Documentation

- **Setup Guide** - `docs/SETUP_GUIDE.md`
- **Database Documentation** - `docs/DATABASE.md`
- **API Documentation** - `docs/API.md`
- **Deployment Guide** - `docs/DEPLOYMENT.md`

## 🚢 Deployment

### Deploy to Vercel (Recommended)
```bash
vercel deploy
```

### Deploy to Netlify
```bash
netlify deploy --prod
```

### Deploy to Custom Server
1. SSH into server
2. Clone repository
3. Configure domain
4. Enable HTTPS
5. Update config.js

See `docs/DEPLOYMENT.md` for detailed instructions.

## 🐛 Troubleshooting

**Problem: Database connection failed**
- Check Supabase URL in config.js
- Verify internet connection
- Check Supabase project status

**Problem: Emails not sending**
- Verify EmailJS credentials
- Check email templates are created
- Review EmailJS dashboard logs

**Problem: WhatsApp not opening**
- Verify phone number format
- Ensure country code (+233)
- Check browser pop-up settings

**Problem: Images not uploading**
- Check storage bucket exists and is public
- Verify file size under 5MB
- Check browser file upload limit

See `SETUP_GUIDE.md` for more troubleshooting.

## 📈 Performance Metrics

Target performance:
- **Page Load Time:** < 3 seconds
- **Largest Contentful Paint (LCP):** < 2.5s
- **First Input Delay (FID):** < 100ms
- **Cumulative Layout Shift (CLS):** < 0.1

## 🔄 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile:** < 480px
- **Tablet:** 480px - 768px
- **Desktop:** > 768px

## 🤝 Contributing

To contribute improvements:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

Divine Connect is proprietary software. All rights reserved.

## 📞 Support

For support inquiries:
- Email: support@divineconnect.com
- Phone: +233 XXX XXX XXXX
- Website: https://divineconnect.com
- WhatsApp: +233 XXX XXX XXXX

## 🙏 Acknowledgments

- Supabase for excellent backend services
- EmailJS for email delivery
- Google Maps for location services
- Font Awesome for icons
- AOS for scroll animations
- Chart.js for data visualization

## 📊 Analytics

Divine Connect uses analytics to understand user behavior and improve the platform. No personal data is sold. See Privacy Policy for details.

## 🔐 Privacy & Terms

- **Privacy Policy:** Detailed in settings
- **Terms of Service:** Available during registration
- **Data Protection:** GDPR compliant
- **Cookie Policy:** Explained in notices

## 🌍 Future Roadmap

Planned features:
- [ ] Mobile app (React Native)
- [ ] AI-powered product recommendations
- [ ] Integrated payment processing
- [ ] Video product demos
- [ ] Live chat support
- [ ] Producer certification program
- [ ] Subscription services
- [ ] Advanced analytics dashboard
- [ ] API for third-party integrations
- [ ] Multi-language support

## 📝 Changelog

### Version 1.0.0 (Initial Release)
- Complete marketplace platform
- User authentication system
- Product management
- Order management
- Email notifications
- WhatsApp integration
- Producer approval workflow
- Admin dashboard
- Responsive design

---

**Divine Connect** - Connecting Ghana's Local Producers with Buyers 🇬🇭

Made with ❤️ for Ghana's entrepreneurs
