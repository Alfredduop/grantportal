# Deploy to Vercel - Complete Guide

## Why Vercel is Perfect for This Setup

✅ **Unlimited custom domains** (no restrictions like Framer)  
✅ **Excellent React/SPA support** with automatic optimization  
✅ **Built-in environment variables** for Supabase/Stripe  
✅ **Global CDN** for fast loading worldwide  
✅ **Automatic HTTPS** for your subdomain  
✅ **Zero-downtime deployments** with instant rollbacks  
✅ **Perfect for your CNAME setup** - works immediately  

## Step 1: Prepare Your Project (2 minutes)

### Create Vercel Configuration
Create a `vercel.json` file in your project root:

```json
{
  "name": "grant-portal-apply",
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "env": {
    "REACT_APP_SUPABASE_URL": "@react_app_supabase_url",
    "REACT_APP_SUPABASE_ANON_KEY": "@react_app_supabase_anon_key",
    "REACT_APP_STRIPE_PUBLISHABLE_KEY": "@react_app_stripe_publishable_key",
    "REACT_APP_NOTION_API_KEY": "@react_app_notion_api_key",
    "REACT_APP_NOTION_DATABASE_ID": "@react_app_notion_database_id"
  }
}
```

### Update package.json scripts
Ensure your `package.json` has the correct build script:

```json
{
  "scripts": {
    "build": "vite build",
    "vercel-build": "npm run build"
  }
}
```

## Step 2: Deploy to Vercel (5 minutes)

### Option A: GitHub Integration (Recommended)

1. **Push your code to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

2. **Go to Vercel**:
   - Visit: https://vercel.com
   - Click "Sign up" and choose "Continue with GitHub"
   - Authorize Vercel to access your repositories

3. **Import Your Project**:
   - Click "Add New..." → "Project"
   - Find your grant portal repository
   - Click "Import"

4. **Configure Build Settings**:
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: build
   Install Command: npm install
   ```

5. **Add Environment Variables**:
   Click "Environment Variables" and add:
   ```
   REACT_APP_SUPABASE_URL=your_actual_value
   REACT_APP_SUPABASE_ANON_KEY=your_actual_value  
   REACT_APP_STRIPE_PUBLISHABLE_KEY=your_actual_value
   REACT_APP_NOTION_API_KEY=your_actual_value
   REACT_APP_NOTION_DATABASE_ID=your_actual_value
   ```

6. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes for deployment to complete

### Option B: Vercel CLI (Alternative)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from your project directory
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? [Your account]
# - Link to existing project? N
# - Project name: grant-portal-apply
# - In which directory? ./
# - Want to override settings? N
```

## Step 3: Add Custom Domain (2 minutes)

### In Vercel Dashboard:

1. **Go to your project** → **Settings** → **Domains**

2. **Add Domain**:
   - Enter: `apply.grantportal.io`
   - Click "Add"

3. **Domain Status**:
   - Should show "Valid Configuration" immediately
   - If not, wait 5-10 minutes for DNS propagation

4. **SSL Certificate**:
   - Automatically provisioned within 24 hours
   - Usually ready within 10 minutes

## Step 4: Verify Deployment (5 minutes)

### Test Your Application

1. **Visit**: https://apply.grantportal.io
2. **Expected**: Your grant application form loads perfectly
3. **Check**: 
   - ✅ Form loads without errors
   - ✅ SSL certificate active (green padlock)
   - ✅ All environment variables working
   - ✅ Supabase integration functional
   - ✅ Stripe payments working

### Performance Verification

```bash
# Test speed
curl -w "@curl-format.txt" -o /dev/null -s "https://apply.grantportal.io"

# Test from multiple locations
# Use: https://www.webpagetest.org/
```

## Step 5: Configure Automatic Deployments (1 minute)

### GitHub Integration Benefits:
- **Push to deploy**: Every push to `main` branch automatically deploys
- **Preview deployments**: Pull requests get their own preview URLs
- **Instant rollbacks**: One-click rollback to any previous deployment

### Webhook Configuration (Optional):
If you want manual control, disable auto-deployments:
1. **Project Settings** → **Git** 
2. **Uncheck "Auto-Deploy"**
3. **Use Vercel CLI** for manual deployments

## Environment Variables Management

### Production Variables (Required):
```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_... (or pk_test_...)
REACT_APP_NOTION_API_KEY=secret_... 
REACT_APP_NOTION_DATABASE_ID=abc123...
```

### Development Variables (Optional):
```env
REACT_APP_ENV=production
REACT_APP_DEBUG=false
REACT_APP_API_BASE_URL=https://apply.grantportal.io
```

## Expected File Structure After Setup

```
your-project/
├── vercel.json              ← New Vercel config
├── App.tsx                  ← Your existing app
├── package.json             ← Updated scripts
├── .vercel/                 ← Auto-generated
│   └── project.json
└── ... (rest of your files)
```

## Troubleshooting Common Issues

### Issue: Domain shows "404 - Project not found"
**Solution**: 
- Check domain is added in Vercel dashboard
- Verify CNAME record points to `cname.vercel-dns.com`
- Wait up to 24 hours for full propagation

### Issue: Environment variables not working
**Solution**:
- Check all variables are set in Vercel dashboard
- Ensure variable names start with `REACT_APP_`
- Redeploy after adding variables

### Issue: Build fails
**Solution**:
- Check build logs in Vercel dashboard
- Ensure all dependencies in package.json
- Verify build command is correct: `npm run build`

### Issue: CORS errors with Supabase
**Solution**:
- Add `https://apply.grantportal.io` to Supabase allowed origins
- Update Supabase project settings → Authentication → Site URL

## Migration Benefits Over Framer

### Performance Improvements:
- **50-80% faster** loading times
- **Global CDN** with edge caching
- **Optimized React builds** with code splitting
- **Automatic image optimization**

### Developer Experience:
- **Git-based deployments** 
- **Preview deployments** for testing
- **Real-time logs** and monitoring
- **One-click rollbacks**

### Cost Comparison:
- **Vercel Pro**: $20/month (if needed)
- **Vercel Hobby**: Free for personal projects
- **vs Framer**: No additional domain fees

## Success Metrics

### After successful deployment:

✅ **DNS Resolution**: `apply.grantportal.io` → Vercel IP  
✅ **SSL Certificate**: Valid HTTPS with green padlock  
✅ **Application Load**: < 2 second initial load time  
✅ **Form Functionality**: Supabase integration working  
✅ **Payment Processing**: Stripe integration functional  
✅ **Mobile Responsiveness**: Works on all devices  
✅ **SEO Optimization**: Meta tags and social sharing  

## Monitoring & Analytics

### Built-in Vercel Analytics:
- **Core Web Vitals** tracking
- **Performance monitoring**
- **Error tracking**
- **Geographic performance data**

### Google Analytics Integration:
```tsx
// Add to your App.tsx
import { useEffect } from 'react';

useEffect(() => {
  // Google Analytics
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: document.title,
      page_location: window.location.href
    });
  }
}, []);
```

## Next Steps After Deployment

1. ✅ **Test thoroughly**: Full application functionality
2. 🔄 **Update DNS**: Ensure CNAME points to Vercel
3. 📊 **Add monitoring**: Set up error tracking
4. 🚀 **Performance optimization**: Review Core Web Vitals
5. 📈 **Analytics setup**: Track user engagement
6. 🔒 **Security review**: Audit environment variables

Your React application will be live on `apply.grantportal.io` with professional hosting, automatic deployments, and excellent performance!