# Deploy Grant Portal to Vercel - Exact Steps

## Pre-Deployment Setup (2 minutes)

### 1. Prepare Your Repository
```bash
# Ensure all files are committed
git add .
git commit -m "Ready for Vercel deployment - grant portal subdomain"
git push origin main
```

### 2. Environment Variables You'll Need
Have these values ready from your current setup:

```env
REACT_APP_SUPABASE_URL=https://xxxxxxxxxxx.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_... (or pk_test_...)
REACT_APP_NOTION_API_KEY=secret_...
REACT_APP_NOTION_DATABASE_ID=abc123...
```

## Vercel Deployment (10 minutes)

### Step 1: Create Vercel Account & Import Project

1. **Go to**: https://vercel.com/signup
2. **Sign up with GitHub** (recommended for automatic deployments)
3. **Click "Add New..."** → **"Project"**
4. **Import your repository** (grant portal project)

### Step 2: Configure Build Settings

Vercel should auto-detect these settings, but verify:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: build
Install Command: npm install
Root Directory: ./
```

### Step 3: Add Environment Variables

In the **Environment Variables** section, add each variable:

| Name | Value | Environment |
|------|-------|-------------|
| `REACT_APP_SUPABASE_URL` | `https://xxxxxxxxxxx.supabase.co` | Production |
| `REACT_APP_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIs...` | Production |
| `REACT_APP_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` | Production |
| `REACT_APP_NOTION_API_KEY` | `secret_...` | Production |
| `REACT_APP_NOTION_DATABASE_ID` | `abc123...` | Production |

### Step 4: Deploy

1. **Click "Deploy"**
2. **Wait 2-3 minutes** for build to complete
3. **Note your temporary URL**: `grant-portal-apply-xxx.vercel.app`

### Step 5: Add Custom Domain

1. **Go to Project Settings** → **Domains**
2. **Click "Add Domain"**
3. **Enter**: `apply.grantportal.io`
4. **Click "Add"**

**Expected Result**: "Valid Configuration" ✅

## Verification Checklist (5 minutes)

### Test Your Deployment

- [ ] **Visit**: https://apply.grantportal.io
- [ ] **Application loads**: Grant form appears correctly
- [ ] **No console errors**: Check browser developer tools
- [ ] **SSL working**: Green padlock in address bar
- [ ] **Form submission**: Can submit grant applications
- [ ] **Supabase integration**: Data saves to your database
- [ ] **Stripe integration**: Subscription tiers load properly
- [ ] **Navigation**: All links and routing work correctly

### Test Environment Variables

- [ ] **Supabase**: Form submissions save to your database
- [ ] **Stripe**: Subscription tiers display with correct pricing
- [ ] **Notion**: Grant opportunities load from your database
- [ ] **No "undefined" errors**: All environment variables loaded

## Exact Commands for CLI Deployment (Alternative)

If you prefer command line deployment:

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from your project directory
vercel

# Add environment variables via CLI
vercel env add REACT_APP_SUPABASE_URL production
vercel env add REACT_APP_SUPABASE_ANON_KEY production
vercel env add REACT_APP_STRIPE_PUBLISHABLE_KEY production
vercel env add REACT_APP_NOTION_API_KEY production
vercel env add REACT_APP_NOTION_DATABASE_ID production

# Add custom domain
vercel domains add apply.grantportal.io

# Deploy to production
vercel --prod
```

## Troubleshooting Quick Fixes

### Build Fails
```bash
# Test build locally first
npm run build

# Check for missing dependencies
npm install

# Verify package.json scripts
```

### Environment Variables Not Working
1. **Check names**: Must start with `REACT_APP_`
2. **Check values**: No quotes needed in Vercel dashboard
3. **Redeploy**: After adding variables, trigger new deployment

### Domain Not Resolving
1. **Check DNS**: Verify CNAME record in Only Domains
2. **Wait**: DNS propagation can take up to 24 hours
3. **Test**: Use `nslookup apply.grantportal.io`

### 404 Errors on Routes
- **Vercel.json configuration**: Already configured in your project
- **SPA routing**: Should work automatically with your vercel.json

## Expected Timeline

| Step | Duration | Status |
|------|----------|--------|
| Repository setup | 2 min | ⏳ |
| Vercel account creation | 2 min | ⏳ |
| Project import | 1 min | ⏳ |
| Environment variables | 3 min | ⏳ |
| Initial deployment | 3 min | ⏳ |
| Custom domain setup | 1 min | ⏳ |
| DNS propagation | 10-30 min | ⏳ |
| SSL certificate | 10-30 min | ⏳ |
| **Total** | **30-60 min** | |

## Post-Deployment Actions

### Immediate (within 1 hour):
- [ ] **Full functionality test**: Test entire grant application flow
- [ ] **Performance check**: Use PageSpeed Insights
- [ ] **Mobile testing**: Test on different devices
- [ ] **Cross-browser testing**: Chrome, Safari, Firefox, Edge

### Within 24 hours:
- [ ] **Monitor errors**: Check Vercel function logs
- [ ] **Performance optimization**: Review Core Web Vitals
- [ ] **SEO verification**: Test meta tags and social sharing
- [ ] **Analytics setup**: Add Google Analytics if needed

### Ongoing:
- [ ] **Automatic deployments**: Every push to main deploys automatically
- [ ] **Error monitoring**: Set up error tracking
- [ ] **Performance monitoring**: Regular speed tests
- [ ] **User feedback**: Monitor application usage

## Success Metrics

### Technical Success:
✅ **Sub-3 second load time** on 3G connection  
✅ **Core Web Vitals**: All metrics in green  
✅ **Zero JavaScript errors** in production  
✅ **99.9% uptime** via Vercel status  

### Functional Success:
✅ **Grant applications**: Successfully submit to Supabase  
✅ **Subscription flow**: Stripe integration working  
✅ **Grant database**: Notion integration functional  
✅ **Email notifications**: All automated emails working  

## Automatic Deployment Benefits

With GitHub integration, you get:
- **Push to deploy**: Every code change automatically deployed
- **Preview deployments**: Test changes before going live
- **Instant rollbacks**: One-click revert to previous version
- **Branch deployments**: Test features on separate URLs

Your grant portal application will be live at https://apply.grantportal.io with professional hosting! 🚀