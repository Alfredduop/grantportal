# GitHub + Vercel Deployment Instructions

## Step 1: Initialize Git Repository (if not already done)

```bash
# Navigate to your project directory
cd /path/to/your/grant-portal-project

# Initialize git (if not already a git repository)
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: Grant Portal Australia application"
```

## Step 2: Create GitHub Repository

### Option A: GitHub Web Interface
1. **Go to**: https://github.com/new
2. **Repository name**: `grant-portal-australia`
3. **Description**: `Grant Portal Australia - Application System with Supabase & Stripe Integration`
4. **Visibility**: Private (recommended for business application)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. **Click "Create repository"**

### Option B: GitHub CLI (if you have it installed)
```bash
# Create repository with GitHub CLI
gh repo create grant-portal-australia --private --description "Grant Portal Australia - Application System"
```

## Step 3: Connect Local Repository to GitHub

After creating the GitHub repository, you'll see commands like these. Use them:

```bash
# Add the remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/grant-portal-australia.git

# Set the default branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 4: Verify GitHub Upload

1. **Go to your repository**: `https://github.com/YOUR_USERNAME/grant-portal-australia`
2. **Check that all files are present**:
   - ✅ App.tsx
   - ✅ package.json
   - ✅ vercel.json
   - ✅ components/ directory
   - ✅ lib/ directory
   - ✅ styles/globals.css
   - ✅ README.md

## Step 5: Deploy to Vercel

### Option A: Vercel Dashboard (Recommended)

1. **Go to**: https://vercel.com
2. **Sign up/Login** with GitHub
3. **Click "Add New..."** → **"Project"**
4. **Import your repository**: `grant-portal-australia`
5. **Configure build settings**:
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: build
   Install Command: npm install
   ```

6. **Add Environment Variables**:
   Click "Environment Variables" and add:
   ```
   REACT_APP_SUPABASE_URL=https://your-project.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
   REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_key
   REACT_APP_NOTION_API_KEY=your_notion_key
   REACT_APP_NOTION_DATABASE_ID=your_database_id
   ```

7. **Click "Deploy"**
8. **Wait 2-3 minutes** for deployment

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? [Your account]
# - Link to existing project? N
# - Project name: grant-portal-australia
# - In which directory? ./
# - Want to override settings? N

# Deploy to production
vercel --prod
```

## Step 6: Add Custom Domain

1. **In Vercel dashboard** → **Your Project** → **Settings** → **Domains**
2. **Click "Add Domain"**
3. **Enter**: `apply.grantportal.io`
4. **Click "Add"**
5. **Should show "Valid Configuration"** ✅

## Step 7: Test Your Deployment

1. **Visit**: https://apply.grantportal.io
2. **Check**:
   - ✅ Application loads
   - ✅ Form works
   - ✅ No console errors
   - ✅ SSL certificate active
   - ✅ Environment variables working

## Step 8: Set Up Automatic Deployments

With GitHub integration, you get:
- **Every push to main** → Automatic deployment
- **Pull requests** → Preview deployments
- **Build status** → Visible in GitHub

## Complete Command Sequence

Here are all the commands in sequence:

```bash
# 1. Ensure you're in your project directory
cd /path/to/your/grant-portal-project

# 2. Initialize git (if needed)
git init

# 3. Add all files
git add .

# 4. Initial commit
git commit -m "Initial commit: Grant Portal Australia application"

# 5. Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/grant-portal-australia.git

# 6. Set main branch
git branch -M main

# 7. Push to GitHub
git push -u origin main

# 8. Install Vercel CLI (if using CLI deployment)
npm i -g vercel

# 9. Login to Vercel
vercel login

# 10. Deploy
vercel --prod
```

## Troubleshooting

### Git Push Issues
```bash
# If remote already exists
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/grant-portal-australia.git

# If authentication issues
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"
```

### Build Issues on Vercel
1. **Check build logs** in Vercel dashboard
2. **Verify environment variables** are set correctly
3. **Test build locally**: `npm run build`

### Domain Issues
1. **Ensure DNS has propagated**: Use dnschecker.org
2. **Check CNAME record**: `apply` → `cname.vercel-dns.com`
3. **Wait up to 24 hours** for SSL certificate

## Next Steps After Deployment

1. ✅ **Test full functionality**
2. 🔄 **Set up monitoring** (Vercel Analytics)
3. 📊 **Add Google Analytics** (if needed)
4. 🔐 **Review security settings**
5. 📧 **Test email notifications**
6. 💳 **Test Stripe payments**
7. 📝 **Verify Notion integration**

## Success Metrics

### Technical Success:
- ✅ GitHub repository created and populated
- ✅ Vercel deployment successful
- ✅ Custom domain working (apply.grantportal.io)
- ✅ SSL certificate active
- ✅ Environment variables configured
- ✅ All integrations working (Supabase, Stripe, Notion)

### Functional Success:
- ✅ Grant application form submits successfully
- ✅ Subscription tiers display with correct pricing
- ✅ Payment processing works
- ✅ Grant opportunities load from Notion
- ✅ Data saves to Supabase
- ✅ Email notifications sent

Your Grant Portal application will be live and accessible at https://apply.grantportal.io! 🚀