# Divine Connect - E-Commerce Platform

## Project Structure

```
divine-connect/
│
├── index.html                 # Home page
├── login.html                 # Login page
├── register.html              # Registration page (buyer/producer)
├── products.html              # Products listing page
├── product-details.html       # Single product detail page
├── cart.html                  # Shopping cart page
├── checkout.html              # Checkout page
├── profile.html               # User profile page
├── favorites.html             # Saved favorites page
│
├── buyer-dashboard.html       # Buyer dashboard
├── producer-dashboard.html    # Producer dashboard
├── admin-dashboard.html       # Admin panel
│
├── css/
│   ├── style.css              # Main stylesheet
│   ├── dashboard.css          # Dashboard styles
│   ├── admin.css              # Admin panel styles
│   ├── responsive.css         # Responsive design
│   └── animations.css         # Animation definitions
│
├── js/
│   ├── config.js              # Configuration (Supabase, EmailJS, etc.)
│   ├── auth.js                # Authentication logic
│   ├── supabase.js            # Supabase client setup
│   ├── products.js            # Product management
│   ├── cart.js                # Cart management
│   ├── dashboard.js           # Dashboard functionality
│   ├── producer.js            # Producer-specific logic
│   ├── buyer.js               # Buyer-specific logic
│   ├── admin.js               # Admin panel logic
│   ├── emailjs-service.js     # EmailJS integration
│   ├── whatsapp.js            # WhatsApp integration
│   ├── maps.js                # Google Maps integration
│   └── utils.js               # Utility functions
│
├── database/
│   └── schema.sql             # Complete database schema
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── docs/
│   ├── SETUP.md               # Setup instructions
│   ├── DATABASE.md            # Database documentation
│   ├── API.md                 # API documentation
│   ├── SUPABASE_SETUP.md      # Supabase configuration
│   ├── EMAILJS_SETUP.md       # EmailJS setup
│   └── DEPLOYMENT.md          # Deployment guide
│
└── .env.example               # Environment variables template
```

## Key Features

### For Buyers
- User registration and authentication
- Browse products by category
- Search and filter products
- View producer profiles
- Add products to cart
- Favorites/wishlist
- Direct WhatsApp contact with producers
- Purchase history
- Email notifications
- User dashboard

### For Producers
- Business registration
- Product management (add, edit, delete)
- Inventory management
- Order management
- Analytics dashboard
- Buyer enquiries
- Email and in-app notifications
- Profile management

### For Admins
- User management
- Producer approval system
- Product moderation
- Category management
- Analytics and reports
- Order management

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Email**: EmailJS
- **Maps**: Google Maps API
- **Icons**: Font Awesome
- **Animations**: AOS (Animate On Scroll)
- **Charts**: Chart.js

## Installation & Setup

1. Clone the repository
2. Set up Supabase project
3. Configure EmailJS
4. Set up environment variables
5. Deploy to hosting platform

See `docs/SETUP.md` for detailed instructions.

## Security Features

- Row-level security (RLS) policies
- Secure authentication
- Input validation
- SQL injection prevention
- XSS protection
- CSRF protection
- Rate limiting recommendations

## Performance Optimization

- Lazy loading images
- Minified CSS and JavaScript
- Responsive design
- Caching strategies
- Database indexing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

Proprietary - All rights reserved

## Support

For support, please contact support@divineconnect.com
