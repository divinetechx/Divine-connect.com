# Divine Connect - Setup & Deployment Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Supabase Setup](#supabase-setup)
3. [EmailJS Configuration](#emailjs-configuration)
4. [Google Maps API](#google-maps-api)
5. [Environment Configuration](#environment-configuration)
6. [Local Development](#local-development)
7. [Deployment](#deployment)
8. [Security Best Practices](#security-best-practices)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have:
- A Supabase account (https://supabase.com)
- An EmailJS account (https://www.emailjs.com)
- A Google Maps API key (https://console.cloud.google.com)
- A code editor (VS Code recommended)
- Basic knowledge of HTML, CSS, and JavaScript
- Git installed for version control

---

## Supabase Setup

### 1. Create a Supabase Project

1. Go to https://supabase.com and sign up/login
2. Click "New Project"
3. Fill in:
   - Project name: `divine-connect`
   - Database password: Create a strong password
   - Region: Choose closest to Ghana (Europe or US East)
4. Click "Create new project" and wait for initialization (5-10 minutes)

### 2. Run Database Schema

1. In Supabase dashboard, go to SQL Editor
2. Click "New Query"
3. Copy the entire content of `database/schema.sql`
4. Paste it into the SQL editor
5. Click "Run"
6. Verify all tables are created in the Tables section

### 3. Get API Credentials

1. Go to Settings → API
2. Copy:
   - **Project URL** → This is your `SUPABASE_URL`
   - **Anon/Public Key** → This is your `SUPABASE_ANON_KEY`
3. Keep the Service Role Key safe (only for server-side operations)

### 4. Configure Storage Buckets

1. Go to Storage in the sidebar
2. Create new bucket named `products`
   - Make it public
3. Create new bucket named `profiles`
   - Make it public
4. Create new bucket named `avatars`
   - Make it public

### 5. Enable Row Level Security (RLS)

All tables already have RLS enabled in the schema. Verify:
1. Go to Authentication → Policies
2. Ensure RLS is enabled for all tables
3. Test with sample user accounts

### 6. Setup Authentication Providers (Optional)

1. Go to Authentication → Providers
2. Enable:
   - Email (already enabled)
   - Google OAuth (recommended)
   - Facebook OAuth (optional)
3. Fill in OAuth credentials from respective platforms

---

## EmailJS Configuration

### 1. Create EmailJS Account

1. Go to https://www.emailjs.com
2. Sign up for free account
3. Verify email address

### 2. Setup Email Service

1. Go to Email Services
2. Click "Connect a Service"
3. Choose your email provider:
   - Gmail (recommended for simplicity)
   - Or use a custom SMTP service
4. Follow the setup instructions
5. Copy your **Service ID**

### 3. Create Email Templates

1. Go to Email Templates
2. Create templates for:

**Template 1: Buyer Registration**
- Name: `buyer_registration`
- Template Variables:
  - `to_email`
  - `buyer_name`
  - `first_name`
- Sample HTML:
```html
<h2>Welcome to Divine Connect!</h2>
<p>Hi {{buyer_name}},</p>
<p>Your account has been created successfully.</p>
<p>Start shopping for quality products from local producers.</p>
<a href="https://divineconnect.com">Visit Divine Connect</a>
```

**Template 2: Producer Registration**
- Name: `producer_registration`
- Template Variables:
  - `to_email`
  - `business_name`
  - `owner_name`
- Similar structure with producer-specific messaging

**Template 3: Order Confirmation (Buyer)**
- Name: `order_confirmation_buyer`
- Template Variables:
  - `to_email`
  - `buyer_name`
  - `product_name`
  - `quantity`
  - `total_amount`
  - `producer_name`
  - `producer_whatsapp`

**Template 4: Order Confirmation (Producer)**
- Name: `order_confirmation_producer`
- Template Variables:
  - `to_email`
  - `producer_name`
  - `buyer_name`
  - `buyer_email`
  - `product_name`
  - `quantity`
  - `total_amount`

**Template 5: Product Added**
- Name: `product_added`
- Template Variables:
  - `to_email`
  - `producer_name`
  - `product_name`

### 4. Get EmailJS Credentials

1. Go to Account → API Keys
2. Copy:
   - **Service ID** → `EMAILJS_SERVICE_ID`
   - **Public Key** → `EMAILJS_PUBLIC_KEY`
3. You'll use these to configure the application

---

## Google Maps API

### 1. Create Google Cloud Project

1. Go to https://console.cloud.google.com
2. Create new project: "Divine Connect"
3. Enable APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create API Key (Restricted to HTTP referrers)
5. Add your domain to restrictions
6. Copy the API key → `GOOGLE_MAPS_API_KEY`

---

## Environment Configuration

### 1. Update config.js

Edit `config.js` with your credentials:

```javascript
const CONFIG = {
  SUPABASE: {
    URL: 'https://your-project.supabase.co',
    ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  },
  EMAILJS: {
    SERVICE_ID: 'service_abc123xyz',
    PUBLIC_KEY: 'abcd1234efgh5678ijkl',
    TEMPLATE_IDS: {
      BUYER_REGISTRATION: 'template_buyer_reg',
      PRODUCER_REGISTRATION: 'template_producer_reg',
      ORDER_CONFIRMATION_BUYER: 'template_order_buyer',
      ORDER_CONFIRMATION_PRODUCER: 'template_order_producer',
      PRODUCT_ADDED: 'template_product_added',
    },
  },
  GOOGLE_MAPS: {
    API_KEY: 'AIzaSyDk...',
  },
};
```

### 2. Create .env File (for server-side)

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
EMAILJS_SERVICE_ID=service_abc123xyz
EMAILJS_PUBLIC_KEY=abcd1234efgh5678ijkl
GOOGLE_MAPS_API_KEY=AIzaSyDk...
NODE_ENV=production
```

---

## Local Development

### 1. Setup Local Server

For local development, use a simple HTTP server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

### 2. Access Application

Open browser and navigate to:
```
http://localhost:8000
```

### 3. Test Authentication

1. Create test buyer account
2. Create test producer account
3. Verify emails are received
4. Test login/logout

### 4. Test Product Creation

1. Login as producer
2. Create sample product
3. Upload product image
4. Verify product appears in products page

---

## Deployment

### Option 1: Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variables in Settings:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_PUBLIC_KEY`
   - `GOOGLE_MAPS_API_KEY`
5. Click Deploy

### Option 2: Deploy to Netlify

1. Push code to GitHub
2. Go to https://netlify.com
3. Connect your repository
4. Add environment variables in Site settings
5. Deploy

### Option 3: Deploy to Your Own Server

```bash
# SSH into your server
ssh user@your-domain.com

# Clone repository
git clone https://github.com/your-repo/divine-connect.git
cd divine-connect

# Configure web server (Nginx example)
# Point root directory to project folder
# Enable HTTPS with Let's Encrypt

# Update config.js with production URLs
```

### 4: Configure Custom Domain

1. Update domain DNS records
2. Enable HTTPS/SSL certificate
3. Update Supabase CORS settings:
   - Go to Settings → CORS
   - Add your domain: `https://yourdomain.com`

---

## Security Best Practices

### 1. API Keys Security

- Never commit config.js with real keys
- Use environment variables for production
- Rotate keys regularly
- Use separate keys for development/production

### 2. Database Security

- Enable Row Level Security (RLS) on all tables ✓
- Use Supabase Auth for authentication
- Never expose service role key to client
- Implement rate limiting

### 3. Email Security

- Verify sender identity in EmailJS
- Use dedicated email accounts
- Monitor for suspicious activity
- Implement SPF/DKIM records

### 4. Frontend Security

- Implement CSRF protection
- Validate all user inputs
- Sanitize output to prevent XSS
- Use HTTPS only
- Implement proper CORS policies

### 5. User Data Protection

- Never store passwords in plain text (Supabase handles this)
- Encrypt sensitive data
- Implement data retention policies
- Allow users to delete their data
- Comply with GDPR/local regulations

### 6. File Upload Security

- Validate file types
- Limit file sizes
- Use unique filenames
- Store uploads outside web root
- Scan uploads for malware

---

## Monitoring & Analytics

### 1. Setup Monitoring

- Use Supabase analytics dashboard
- Monitor API usage
- Track database performance
- Set up alerts for anomalies

### 2. Enable Logging

In your application:
```javascript
const logEvent = (event, data) => {
  console.log(`[${new Date().toISOString()}] ${event}:`, data);
  // Send to logging service (e.g., Sentry, LogRocket)
};
```

### 3. Error Tracking

- Use Sentry or similar service
- Log all errors
- Monitor error rates
- Set up alerts

---

## Troubleshooting

### Issue: "Database Connection Failed"

**Solution:**
1. Verify Supabase URL in config.js
2. Check internet connection
3. Verify database is active in Supabase
4. Check CORS settings

### Issue: "Authentication Failed"

**Solution:**
1. Verify email/password
2. Check user exists in Supabase Auth
3. Verify auth policies in database
4. Clear browser cache and cookies

### Issue: "Emails Not Sending"

**Solution:**
1. Verify EmailJS credentials
2. Check template IDs match exactly
3. Verify sender email is authorized
4. Check EmailJS dashboard for errors
5. Test with EmailJS dashboard directly

### Issue: "Images Not Uploading"

**Solution:**
1. Verify bucket exists and is public
2. Check file size limits
3. Verify storage permissions
4. Check browser file upload limits

### Issue: "WhatsApp Not Opening"

**Solution:**
1. Verify phone number format
2. Ensure country code is correct
3. Test with manual WhatsApp link
4. Check browser pop-up settings

### Issue: "Slow Performance"

**Solution:**
1. Enable browser caching
2. Minify CSS/JavaScript
3. Optimize images
4. Implement lazy loading
5. Use CDN for static assets
6. Monitor database query performance

---

## Support & Maintenance

### Regular Tasks

- Update dependencies monthly
- Monitor security advisories
- Backup database weekly
- Review logs and analytics
- Test recovery procedures
- Update SSL certificates

### Getting Help

- Check Supabase docs: https://supabase.com/docs
- EmailJS support: https://www.emailjs.com/docs
- Google Maps docs: https://developers.google.com/maps
- Community forums and Stack Overflow

### Version Control

```bash
# Always commit changes
git add .
git commit -m "Feature: Add product filtering"
git push origin main

# Create releases
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0
```

---

## Performance Optimization Tips

1. **Image Optimization**
   - Use WebP format
   - Compress images before upload
   - Implement lazy loading
   - Use thumbnail generation

2. **Database Optimization**
   - Create indexes on frequently queried columns
   - Use pagination for large datasets
   - Cache frequently accessed data
   - Monitor slow queries

3. **Frontend Optimization**
   - Minify CSS and JavaScript
   - Use gzip compression
   - Implement service workers for offline
   - Use browser caching headers

4. **Network Optimization**
   - Use CDN for static assets
   - Implement request throttling
   - Reduce API calls
   - Use batch operations when possible

---

## License & Support

Divine Connect is proprietary software. For support, contact: support@divineconnect.com

---

## Final Checklist

Before going live, ensure:

- [ ] All API credentials configured
- [ ] Database schema installed
- [ ] Email templates created
- [ ] Custom domain configured
- [ ] HTTPS enabled
- [ ] CORS settings updated
- [ ] Email verification working
- [ ] Product upload working
- [ ] WhatsApp integration tested
- [ ] Mobile responsiveness verified
- [ ] Performance optimized
- [ ] Security audit completed
- [ ] Backup system in place
- [ ] Monitoring enabled
- [ ] Support system set up

Congratulations! Divine Connect is ready for launch! 🚀
