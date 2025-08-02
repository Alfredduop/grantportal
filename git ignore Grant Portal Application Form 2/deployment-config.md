# Single Project Subdomain Setup for apply.grantportal.io
## Adding Subdomain to Your Existing Framer Project

### Overview
Since you already have `grantportal.io` on Framer, you can simply add `apply.grantportal.io` as an additional custom domain to the **same Framer project**. This is much simpler and keeps everything centralized.

## Step 1: Add Custom Domain in Existing Framer Project

### In Your Current Framer Project Dashboard:
1. **Go to Settings** → **Custom Domains**
2. **Click "Add Domain"** (you should already see `grantportal.io` listed)
3. **Enter**: `apply.grantportal.io`
4. **Framer will provide**:
   - DNS target (usually same as your main domain or slightly different)
   - Verification instructions

### Expected Domain List in Framer:
```
✅ grantportal.io (Primary)
🔄 apply.grantportal.io (Adding...)
```

## Step 2: Configure Path-Based Routing in Framer

### Option A: Upload React App to Subdirectory
1. **Create a folder** in your Framer project called `apply/`
2. **Upload your React build** to this folder
3. **Configure routing** so `apply.grantportal.io` → `/apply/` content

### Option B: Root-Level React App (Recommended)
1. **Upload your React app** to the root of your Framer project
2. **Configure domain routing**:
   - `grantportal.io` → Your existing Framer site
   - `apply.grantportal.io` → React application

### Framer Routing Configuration:
In your Framer project settings:
```
Domain Routing:
├── grantportal.io → /main-site (your existing content)
├── www.grantportal.io → /main-site
└── apply.grantportal.io → /react-app (your uploaded React build)
```

## Step 3: Only Domains DNS Configuration

### Add CNAME Record for Subdomain:
1. **Login to Only Domains** → **grantportal.io** → **DNS Management**
2. **Add new CNAME record**:
   ```
   Type: CNAME
   Name: apply
   Target: [same target as your main domain, provided by Framer]
   TTL: 300 seconds
   ```

### Your DNS Records Will Look Like:
```
@ (root)     → CNAME → hosting.framer.com
www          → CNAME → hosting.framer.com  
apply        → CNAME → hosting.framer.com (NEW)
```

## Step 4: Upload Your React Application

### Prepare Your React App:
```bash
# Build your React application
npm run build

# Create deployment package
zip -r grant-portal-react.zip build/*
```

### Upload to Framer:
1. **In your existing Framer project**
2. **Go to Assets** or **Files** section
3. **Upload the built React files**
4. **Configure as a separate app/route**

### Environment Variables in Framer:
Add these to your existing Framer project (won't affect main site):
```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
REACT_APP_NOTION_API_KEY=your_notion_api_key
REACT_APP_NOTION_DATABASE_ID=your_notion_database_id
```

## Step 5: Configure Domain-Specific Behavior

### Update Your React App to Detect Domain:
Add this check in your `App.tsx`:

```typescript
// Add this at the top of your App component
const isSubdomain = typeof window !== 'undefined' && 
  window.location.hostname === 'apply.grantportal.io';

const isMainDomain = typeof window !== 'undefined' && 
  (window.location.hostname === 'grantportal.io' || 
   window.location.hostname === 'www.grantportal.io');
```

### Configure Header Links:
Update your Header component to link back to main site when on subdomain:

```typescript
// In Header.tsx
const logoLink = isSubdomain ? 'https://grantportal.io' : '/';
const navigationLinks = isSubdomain ? [
  { name: 'Home', href: 'https://grantportal.io' },
  { name: 'Services', href: 'https://grantportal.io/services' },
  // ... other main site links
] : [
  // Your existing navigation for main site
];
```

## Advantages of Single Project Approach

### Benefits:
✅ **Simpler management** - Everything in one Framer dashboard  
✅ **Shared resources** - Images, fonts, assets can be reused  
✅ **Unified analytics** - Same tracking across both domains  
✅ **Single billing** - No additional Framer project costs  
✅ **Consistent updates** - Deploy changes to both domains at once  
✅ **Same SSL certificate** - Automatically covers both domains  

### Potential Considerations:
⚠️ **Build size** - Slightly larger project with both sites  
⚠️ **Routing complexity** - Need to configure domain-specific routing  
⚠️ **Cache management** - Ensure proper caching for each domain  

## Testing Process

### Step 1: DNS Propagation
```bash
# Check if subdomain resolves (5-30 minutes after DNS update)
nslookup apply.grantportal.io

# Verify both domains point to same server
nslookup grantportal.io
nslookup apply.grantportal.io
```

### Step 2: Domain Verification in Framer
1. **Return to Framer** → **Settings** → **Custom Domains**
2. **Click "Verify"** next to `apply.grantportal.io`
3. **Should show verified** once DNS propagates

### Step 3: Test Both Domains
- [ ] `https://grantportal.io` - Main site loads normally
- [ ] `https://apply.grantportal.io` - React application loads
- [ ] Both domains have SSL certificates
- [ ] No cross-contamination between sites

## Alternative: Framer's Built-in Routing

### If Framer Supports Path-Based Domain Routing:
Some Framer plans allow you to configure:

```
Domain Rules:
├── grantportal.io/* → Main Framer site
└── apply.grantportal.io/* → React application folder
```

Check your Framer plan features for advanced routing options.

## Troubleshooting

### Both Domains Showing Same Content:
**Problem**: Both domains display the same site  
**Solution**: Configure proper domain routing in Framer project settings

### React App Not Loading:
**Problem**: Subdomain shows 404 or main site  
**Solution**: 
- Ensure React build is uploaded correctly
- Check Framer routing configuration
- Verify environment variables are set

### SSL Issues:
**Problem**: SSL not working for subdomain  
**Solution**:
- Both domains should automatically get SSL
- Wait 24 hours for certificate provisioning
- Contact Framer support if SSL doesn't provision

## Timeline

**Immediate (0-5 minutes):**
- Add custom domain in Framer dashboard
- Upload React application files
- Configure environment variables

**DNS Propagation (5-30 minutes):**
- Add CNAME record in Only Domains
- Verify domain in Framer

**SSL Provisioning (1-24 hours):**
- SSL certificates for both domains
- Full HTTPS functionality

**Testing & Go-Live:**
- Complete functionality testing
- Configure analytics tracking
- Update any hardcoded URLs

This approach keeps everything simple while giving you the subdomain functionality you need!