# Next Steps After Adding CNAME Record

## Step 1: Verify DNS Propagation (5-30 minutes)

### Check DNS Resolution
Wait 5-30 minutes, then test:

```bash
# Check if subdomain resolves
nslookup apply.grantportal.io

# Verify CNAME record
dig apply.grantportal.io CNAME
```

**Expected result:**
```
apply.grantportal.io    canonical name = hosting.framer.com
```

### Online DNS Checker
Use: https://dnschecker.org/?domain=apply.grantportal.io&type=CNAME

**Wait for ✅ green checkmarks** across multiple locations worldwide.

## Step 2: Add Custom Domain in Framer (5 minutes)

### Navigate to Your Existing Project
1. **Go to**: https://framer.com
2. **Login** and **open your existing grantportal.io project**
3. **Click Settings** (gear icon)
4. **Click "Custom Domains"** in sidebar

### Add the Subdomain
1. **Click "Add Domain"** button
2. **Enter**: `apply.grantportal.io`
3. **Click "Add Domain"**
4. **Click "Verify"** (should work immediately if DNS has propagated)

**Your domains should now show:**
```
✅ grantportal.io (Primary)
✅ apply.grantportal.io (Verified)
```

## Step 3: Build Your React Application (2 minutes)

### In Your Project Directory:
```bash
# Install dependencies (if not already done)
npm install

# Build the production version
npm run build
```

This creates a `build/` folder with your compiled React app.

## Step 4: Upload React App to Framer (10 minutes)

### Option A: Manual Upload (Recommended)
1. **In Framer project**, go to **"Assets"** or **"Files"** tab
2. **Create a folder** called `react-app` (optional but organized)
3. **Upload contents of your `build/` folder**:
   - Upload `index.html`
   - Upload `static/` folder
   - Upload any other build files
4. **Ensure file structure is preserved**

### Option B: GitHub Integration (if available)
1. **Push your code to GitHub** (if not already)
2. **In Framer**, connect your GitHub repository
3. **Set build command**: `npm run build`
4. **Set publish directory**: `build`

## Step 5: Configure Environment Variables in Framer (5 minutes)

### Add Required Environment Variables
1. **In Framer project settings**, find **"Environment Variables"**
2. **Add these variables**:

```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
REACT_APP_NOTION_API_KEY=your_notion_api_key
REACT_APP_NOTION_DATABASE_ID=your_notion_database_id
```

**⚠️ Use your actual values** from your current setup.

## Step 6: Configure Domain Routing in Framer (5 minutes)

### Set Up Domain-Specific Routing
Look for these options in Framer:
- **"Domain Routing"**
- **"Custom Routes"** 
- **"Site Configuration"**

**Configure**:
```
grantportal.io → / (your existing Framer site)
apply.grantportal.io → /react-app/ (uploaded React files)
```

### Alternative: Root-Level Configuration
If Framer allows, configure:
```
grantportal.io → main site content
apply.grantportal.io → React application (root level)
```

## Step 7: Test Your Setup (10 minutes)

### Basic Functionality Test
1. **Visit**: `https://apply.grantportal.io`
2. **Expected**: Your React grant application form loads
3. **Check**: No JavaScript errors in browser console
4. **Verify**: SSL certificate is active (green padlock)

### Cross-Domain Navigation Test
1. **From subdomain**, click links to main site
2. **Verify**: Proper navigation between domains
3. **Check**: Header shows correct "external link" icons

### Form Functionality Test
1. **Fill out grant application form**
2. **Submit application**
3. **Verify**: Supabase integration works
4. **Check**: Subscription tiers display correctly

## Step 8: Final Configuration (10 minutes)

### Update Framer Main Site (Optional)
Add a link to your React app on your main grantportal.io site:

```html
<a href="https://apply.grantportal.io">Apply for Grants</a>
```

### Configure Analytics (if using)
Ensure Google Analytics tracks both domains:
1. **Add same GA ID** to both sites
2. **Configure cross-domain tracking**
3. **Test event tracking** on subdomain

## Troubleshooting Common Issues

### Issue: apply.grantportal.io shows 404
**Cause**: Domain routing not configured properly
**Solution**: 
- Check Framer domain routing settings
- Ensure React files uploaded to correct location
- Verify domain verification in Framer

### Issue: React app shows but environment variables don't work
**Cause**: Environment variables not set in Framer
**Solution**:
- Add all REACT_APP_ variables in Framer settings
- Rebuild and re-upload if necessary

### Issue: SSL certificate not working
**Cause**: Domain not fully propagated or verified
**Solution**:
- Wait 24 hours for SSL provisioning
- Ensure domain shows "Verified" in Framer
- Contact Framer support if SSL doesn't provision

### Issue: Styling looks different
**Cause**: CSS files not uploaded properly
**Solution**:
- Ensure all files from `build/static/` are uploaded
- Check file paths are correct
- Verify build process completed successfully

## Success Checklist

- [ ] **DNS resolves**: `apply.grantportal.io` points to correct IP
- [ ] **Domain verified**: Shows ✅ in Framer dashboard  
- [ ] **React app loads**: Grant application form appears
- [ ] **No console errors**: Browser console is clean
- [ ] **SSL active**: Green padlock in address bar
- [ ] **Form works**: Can submit grant applications
- [ ] **Navigation works**: Links between domains function
- [ ] **Styling correct**: App looks as expected
- [ ] **Environment variables work**: Supabase/Stripe integration functions

## Timeline Summary

**If DNS has propagated:**
- Adding domain in Framer: 5 minutes
- Building React app: 2 minutes  
- Uploading to Framer: 10 minutes
- Configuring environment variables: 5 minutes
- Testing: 10 minutes
- **Total**: ~30 minutes

**If DNS hasn't propagated yet:**
- Wait 5-30 minutes for DNS
- Then follow above timeline
- **Total**: ~1 hour maximum

## Next Actions Priority

1. ✅ **First**: Check DNS propagation with `nslookup apply.grantportal.io`
2. ⏱️ **If not ready**: Wait 15 more minutes and check again
3. 🚀 **If ready**: Add domain in Framer and proceed with upload
4. 🧪 **Finally**: Test full functionality

Your React application is ready to go - it just needs to be uploaded to your existing Framer project!