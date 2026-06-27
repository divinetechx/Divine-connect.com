# Divine Connect - Quick Start Guide

## 5-Minute Setup

### Step 1: Get API Credentials (10 minutes)

**Supabase:**
1. Go to https://supabase.com → Sign up
2. Create new project "divine-connect"
3. Go to Settings → API
4. Copy URL and Anon Key

**EmailJS:**
1. Go to https://www.emailjs.com → Sign up
2. Add email service (Gmail recommended)
3. Create email templates for registration and orders
4. Go to Account → API Keys
5. Copy Service ID and Public Key

**Google Maps:**
1. Go to https://console.cloud.google.com
2. Create new project
3. Enable Maps JavaScript API, Places API, Geocoding API
4. Create API Key (restrict to your domain)
5. Copy the key

### Step 2: Setup Database (5 minutes)

1. In Supabase dashboard → SQL Editor
2. Click "New Query"
3. Copy entire content from `database/schema.sql`
4. Paste into SQL editor
5. Click "Run"
6. Wait for schema to install (should see all tables created)

### Step 3: Configure Application (5 minutes)

1. Edit `config.js`:
```javascript
const CONFIG = {
  SUPABASE: {
    URL: 'https://your-project.supabase.co',
    ANON_KEY: 'your-key-here',
  },
  EMAILJS: {
    SERVICE_ID: 'service_xxxxx',
    PUBLIC_KEY: 'your-public-key',
    TEMPLATE_IDS: {
      BUYER_REGISTRATION: 'template_buyer_id',
      // ... add other template IDs
    },
  },
  GOOGLE_MAPS: {
    API_KEY: 'AIzaSyD...',
  },
};
```

2. Save file

### Step 4: Run Locally (2 minutes)

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx http-server

# Option 3: PHP
php -S localhost:8000
```

Open browser: `http://localhost:8000`

### Step 5: Test (5 minutes)

1. Register as buyer
2. Register as producer (use WhatsApp number)
3. Create product as producer
4. Add product to cart as buyer
5. Initiate purchase
6. Check if WhatsApp opens with message

## File Structure Quick Reference

```
Core Pages:
├── index.html              ← Home page
├── login.html              ← Login
├── register.html           ← Registration
├── products.html           ← Product list
├── product-details.html    ← Single product
├── cart.html               ← Shopping cart
├── profile.html            ← User profile
└── favorites.html          ← Wishlist

Dashboards:
├── buyer-dashboard.html    ← Buyer panel
├── producer-dashboard.html ← Producer panel
└── admin-dashboard.html    ← Admin panel

JavaScript Core:
├── config.js               ← Configuration (EDIT THIS!)
├── auth.js                 ← Authentication
├── supabase.js             ← Database
├── products.js             ← Products
├── cart.js                 ← Shopping cart
├── whatsapp.js             ← WhatsApp
├── emailjs-service.js      ← Emails
└── utils.js                ← Helpers

Styles:
└── css/style.css           ← All CSS

Database:
└── database/schema.sql     ← Schema (RUN THIS!)

Documentation:
├── README.md               ← Overview
├── SETUP_GUIDE.md          ← Detailed setup
├── API_DATABASE.md         ← API reference
├── .env.example            ← Configuration template
└── This file               ← Quick start
```

## Essential Commands

### Setup Database
```bash
# Run schema.sql in Supabase SQL Editor
# (The entire schema.sql file in one query)
```

### Start Development Server
```bash
python -m http.server 8000
```

### Test Purchase Flow
1. Login as buyer
2. Browse products
3. Add to cart
4. Checkout (WhatsApp should open)

### Create Test Accounts
- **Buyer:** buyer@test.com / TestPassword123!
- **Producer:** farmer@test.com / TestPassword123!

### Deploy to Vercel
```bash
npm install -g vercel
vercel
# Follow prompts, add environment variables
```

## Pre-Launch Checklist

### Development
- [ ] Database schema installed in Supabase
- [ ] Supabase credentials in config.js
- [ ] EmailJS credentials in config.js
- [ ] Google Maps API key in config.js
- [ ] Email templates created in EmailJS
- [ ] Local server running without errors
- [ ] Can register buyer account
- [ ] Can register producer account
- [ ] Can login/logout
- [ ] Can create product (as producer)
- [ ] Can browse products (as buyer)
- [ ] Can add to cart
- [ ] WhatsApp opens with purchase message
- [ ] Emails send correctly
- [ ] Mobile responsive works

### Production Deployment
- [ ] Custom domain configured
- [ ] HTTPS/SSL enabled
- [ ] All API credentials set
- [ ] Environment variables configured
- [ ] Database backups enabled
- [ ] Monitoring/alerts configured
- [ ] Email templates tested
- [ ] WhatsApp business account verified
- [ ] CORS configured properly
- [ ] Rate limiting enabled
- [ ] Security headers set
- [ ] Logging enabled
- [ ] Admin account created
- [ ] User agreement/privacy policy ready
- [ ] Support contact method active

### Go Live
- [ ] Beta testing with real users
- [ ] All bugs fixed
- [ ] Performance optimized
- [ ] Analytics configured
- [ ] Support system ready
- [ ] Marketing materials prepared
- [ ] Documentation updated
- [ ] Admin trained
- [ ] Backup/recovery tested

## Common Issues & Quick Fixes

### "Database connection failed"
```
→ Check SUPABASE_URL in config.js
→ Verify Supabase project is active
→ Check internet connection
```

### "Emails not sending"
```
→ Verify EMAILJS_SERVICE_ID is correct
→ Check template IDs match exactly
→ Test in EmailJS dashboard directly
→ Verify sender email is authorized
```

### "WhatsApp not opening"
```
→ Check phone number includes +233 country code
→ Try opening WhatsApp manually to verify it's installed
→ Check browser pop-up blocker settings
```

### "Images not uploading"
```
→ Verify Supabase storage bucket exists
→ Check bucket is public
→ Verify file size < 5MB
→ Check file format is allowed (jpg, png, gif)
```

### "404 Not Found Errors"
```
→ Make sure running from correct directory
→ Check file names match exactly (case-sensitive)
→ Verify all .html files are in root directory
```

## Next Steps

1. **Setup (Day 1)**
   - [ ] Get API credentials
   - [ ] Install database schema
   - [ ] Configure config.js
   - [ ] Run locally

2. **Testing (Day 2-3)**
   - [ ] Test all user flows
   - [ ] Test on mobile devices
   - [ ] Test all notifications
   - [ ] Load testing

3. **Customization (Day 4-5)**
   - [ ] Customize branding
   - [ ] Add additional features
   - [ ] Configure analytics
   - [ ] Setup monitoring

4. **Launch (Day 6)**
   - [ ] Deploy to production
   - [ ] Final verification
   - [ ] Monitor for issues
   - [ ] Support users

## Key Features Quick Reference

### Buyers Can:
- Register with email and phone
- Browse products by category
- Search and filter products
- Add to cart and wishlist
- See producer ratings
- Contact producers via WhatsApp
- View order history
- Leave reviews

### Producers Can:
- Register with business info
- Upload unlimited products
- Manage inventory
- View orders and inquiries
- Get business analytics
- See customer ratings
- Monitor sales
- Receive email notifications

### Admins Can:
- Approve/reject producers
- Moderate products
- Manage categories
- View all orders
- See system analytics
- Handle reports
- Monitor users

## Customization Guide

### Change Logo
1. Edit `index.html` header
2. Replace logo text with your own
3. Add logo image in CSS

### Change Colors
1. Edit `css/style.css`
2. Update CSS variables in `:root`
3. Example:
```css
:root {
  --primary-color: #1a73e8;  /* Change this */
  --secondary-color: #34a853;
}
```

### Change Company Name
1. Edit `config.js`: `APP.NAME`
2. Edit `index.html`: HTML title
3. Edit footer text in all pages

### Add New Categories
1. Edit `config.js`: `CATEGORIES` array
2. Update database categories in Supabase
3. Run SQL insert for new categories

## Performance Optimization Tips

```javascript
// Enable caching
localStorage.setItem('cache_key', JSON.stringify(data));

// Lazy load images
<img loading="lazy" src="image.jpg">

// Minify JavaScript/CSS in production

// Enable gzip compression on server

// Use CDN for static assets

// Cache API responses client-side
```

## Security Reminders

🔐 **Never:**
- Commit config.js with real API keys to git
- Share API keys publicly
- Expose service role key to frontend
- Store passwords in plain text
- Disable HTTPS in production

✅ **Always:**
- Use environment variables for secrets
- Enable HTTPS/SSL
- Validate all user inputs
- Keep dependencies updated
- Monitor security logs
- Rotate API keys regularly
- Use strong passwords
- Enable 2FA for admin

## Getting Help

**Documentation:**
- README.md - Project overview
- SETUP_GUIDE.md - Detailed instructions
- API_DATABASE.md - API reference
- This file - Quick start

**Resources:**
- Supabase Docs: https://supabase.com/docs
- EmailJS Docs: https://www.emailjs.com/docs
- Google Maps Docs: https://developers.google.com/maps

**Contact:**
- Email: support@divineconnect.com
- GitHub Issues: Report bugs
- Discord: Community chat

## Development Tips

```javascript
// Check if user is authenticated
if (!authManager.requireAuthentication()) return;

// Show notifications
authManager.showSuccess("Action completed!");
authManager.showError("Something went wrong");
authManager.showLoading("Processing...");

// Fetch data from database
const products = await supabase.getProducts();

// Format currency
Utils.formatCurrency(1000) // → "₵1,000.00"

// Format date
Utils.formatDate(new Date()) // → "Jun 18, 2024"
```

## Deployment Platforms

### Recommended: Vercel
```bash
npm install -g vercel
vercel deploy
```

### Alternative: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Alternative: GitHub Pages
- Push to GitHub
- Enable Pages in settings
- No backend support (use API calls only)

## Monthly Maintenance

- [ ] Review security logs
- [ ] Update dependencies
- [ ] Check backups
- [ ] Monitor performance
- [ ] Review user feedback
- [ ] Update documentation
- [ ] Test disaster recovery
- [ ] Rotate API keys
- [ ] Review analytics
- [ ] Plan new features

## Version History

**v1.0.0** (Current)
- Complete marketplace platform
- User authentication
- Product management
- Order system
- WhatsApp integration
- Email notifications

## Future Roadmap

- [ ] Mobile app (iOS/Android)
- [ ] Integrated payments
- [ ] Video products
- [ ] Live chat
- [ ] AI recommendations
- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] API for partners

---

## You're All Set! 🎉

Your Divine Connect platform is ready to launch!

Next step: Run it locally and test it out:
```bash
python -m http.server 8000
# Open http://localhost:8000
```

Questions? Check SETUP_GUIDE.md or contact support@divineconnect.com

Good luck! 🚀 🇬🇭
