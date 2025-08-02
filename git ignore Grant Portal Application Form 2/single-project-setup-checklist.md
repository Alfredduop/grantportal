# Single Project Setup Checklist for apply.grantportal.io

## Pre-Setup (5 minutes)
- [ ] **Backup existing Framer project** (export/download current site)
- [ ] **Prepare React build files** (`npm run build`)
- [ ] **List current environment variables** (if any)

## Step 1: Framer Project Configuration (10 minutes)

### Add Custom Domain
- [ ] **Login to Framer Dashboard**
- [ ] **Open your existing grantportal.io project**
- [ ] **Go to Settings → Custom Domains**
- [ ] **Click "Add Domain"**
- [ ] **Enter**: `apply.grantportal.io`
- [ ] **Note the DNS target** provided by Framer (e.g., `hosting.framer.com`)

### Upload React Application
- [ ] **Go to Assets or Files section** in Framer
- [ ] **Create folder** called `react-app` (optional)
- [ ] **Upload your React build files**:
  - [ ] Upload `build/` folder contents
  - [ ] Ensure `index.html` is at root level
  - [ ] Upload any assets or static files

### Configure Environment Variables
- [ ] **Go to Settings → Environment Variables**
- [ ] **Add these variables**:
  - [ ] `REACT_APP_SUPABASE_URL`
  - [ ] `REACT_APP_SUPABASE_ANON_KEY` 
  - [ ] `REACT_APP_STRIPE_PUBLISHABLE_KEY`
  - [ ] `REACT_APP_NOTION_API_KEY`
  - [ ] `REACT_APP_NOTION_DATABASE_ID`
  - [ ] `REACT_APP_GA_ID` (optional)

### Configure Domain Routing (if available)
- [ ] **Check if Framer offers domain-specific routing**
- [ ] **Configure**:
  - `grantportal.io` → Main Framer site
  - `apply.grantportal.io` → React application

## Step 2: Only Domains DNS Configuration (5 minutes)

### Access DNS Management
- [ ] **Login to Only Domains**: https://onlydomains.com
- [ ] **Navigate to**: My Domains → grantportal.io
- [ ] **Click**: DNS Management

### Add CNAME Record
- [ ] **Click "Add Record"**
- [ ] **Select**: CNAME
- [ ] **Enter**:
  - **Name/Host**: `apply`
  - **Target/Points to**: [DNS target from Framer]
  - **TTL**: `300` (5 minutes)
- [ ] **Save the record**

### Verify DNS Setup
- [ ] **Don't modify existing records** for main domain
- [ ] **Confirm existing records remain**:
  - @ → [pointing to Framer]
  - www → [pointing to Framer]
  - apply → [new record pointing to Framer]

## Step 3: Testing & Verification (15-30 minutes)

### DNS Propagation Check
Wait 5-30 minutes, then test:
- [ ] **Command line check**: `nslookup apply.grantportal.io`
- [ ] **Online checker**: https://dnschecker.org
- [ ] **Verify both domains resolve to same IP**

### Domain Verification in Framer
- [ ] **Return to Framer Dashboard**
- [ ] **Go to Settings → Custom Domains**
- [ ] **Click "Verify" next to apply.grantportal.io**
- [ ] **Wait for verification** (green checkmark)

### Functional Testing
- [ ] **Main site test**: https://grantportal.io loads normally
- [ ] **Subdomain test**: https://apply.grantportal.io loads React app
- [ ] **Cross-domain navigation**: Links between domains work
- [ ] **Form submissions**: Grant application form works
- [ ] **Payment flow**: Stripe checkout functions
- [ ] **Mobile responsiveness**: Both sites work on mobile

## Step 4: SSL & Security (Automatic, 1-24 hours)
- [ ] **SSL certificate auto-provision** for apply.grantportal.io
- [ ] **HTTPS redirect** enabled
- [ ] **Both domains show green padlock** in browser

## Step 5: Final Configuration (10 minutes)

### Analytics Setup
- [ ] **Verify Google Analytics** tracks both domains
- [ ] **Configure cross-domain tracking** (if needed)
- [ ] **Test event tracking** on subdomain

### SEO Configuration  
- [ ] **Submit apply.grantportal.io to Google Search Console**
- [ ] **Update sitemap** to include subdomain pages
- [ ] **Check meta tags** are correct on subdomain

### Performance Testing
- [ ] **Page speed test**: https://pagespeed.web.dev
- [ ] **Core Web Vitals** check
- [ ] **Mobile usability** test

## Troubleshooting Checklist

### DNS Issues
If `apply.grantportal.io` doesn't resolve:
- [ ] **Double-check CNAME record** in Only Domains
- [ ] **Verify DNS target** matches Framer exactly
- [ ] **Wait longer** (up to 48 hours for global propagation)
- [ ] **Try different DNS checker tools**

### Framer Domain Issues
If domain doesn't verify in Framer:
- [ ] **Ensure DNS has propagated** first
- [ ] **Check for typos** in domain name
- [ ] **Contact Framer support** if verification fails

### React App Issues
If subdomain shows wrong content:
- [ ] **Check React files** uploaded correctly
- [ ] **Verify domain routing** in Framer settings
- [ ] **Check environment variables** are set
- [ ] **Test React build locally** first

### SSL Issues
If HTTPS doesn't work:
- [ ] **Wait 24 hours** for auto-provisioning
- [ ] **Verify domain is verified** in Framer
- [ ] **Check DNS propagation** is complete
- [ ] **Contact Framer support** if SSL fails

## Success Criteria

### Technical
- [ ] `apply.grantportal.io` resolves to correct IP
- [ ] SSL certificate active (green padlock)
- [ ] React application loads correctly
- [ ] No errors in browser console
- [ ] All environment variables working

### Functional
- [ ] Grant application form submits successfully
- [ ] Subscription tiers display and function
- [ ] Grant opportunities load correctly
- [ ] Stripe payment flow works
- [ ] Navigation between domains functions

### SEO & Performance
- [ ] Meta tags correct on subdomain
- [ ] Page load speed acceptable (<3 seconds)
- [ ] Mobile responsiveness maintained
- [ ] Analytics tracking works

## Rollback Plan (if needed)

If something goes wrong:
1. **Remove CNAME record** from Only Domains DNS
2. **Remove custom domain** from Framer project
3. **Wait for DNS to propagate** (5-30 minutes)
4. **Main site should be unaffected**

## Timeline Summary

- **Setup**: 20 minutes
- **DNS Propagation**: 5-30 minutes
- **SSL Provisioning**: 1-24 hours
- **Testing**: 30 minutes
- **Total**: ~1-2 hours (mostly waiting)

## Support Resources

- **Only Domains Support**: https://onlydomains.com/contact
- **Framer Support**: https://framer.com/support
- **DNS Checker**: https://dnschecker.org
- **SSL Checker**: https://www.sslshopper.com/ssl-checker.html

## Notes

- ✅ **No new Framer project needed**
- ✅ **Main site remains completely unaffected**  
- ✅ **Same billing, same dashboard**
- ✅ **Shared assets and resources**
- ✅ **Unified analytics and tracking**

This approach keeps everything simple while giving you the subdomain functionality you need!