# Pre-Upload Checklist

Before uploading to GitHub, make sure you have:

## ✅ Essential Files Ready

**Core Application:**
- [ ] `App.tsx` - ✅ You have this
- [ ] `package.json` - ✅ You have this  
- [ ] `vercel.json` - ✅ You have this
- [ ] `styles/globals.css` - ✅ You have this

**Components:**
- [ ] `components/GrantApplicationForm.tsx` - ✅ You have this
- [ ] `components/SubscriptionTiers.tsx` - ✅ You have this
- [ ] `components/GrantOpportunities.tsx` - ✅ You have this
- [ ] `components/ui/` folder - ✅ You have this

**Configuration:**
- [ ] `lib/supabase.ts` - ✅ You have this
- [ ] `lib/stripe.ts` - ✅ You have this
- [ ] `lib/notion.ts` - ✅ You have this
- [ ] `.gitignore` - ✅ You have this

## ✅ Environment Variables Ready

Have these values ready to paste into Vercel:

```
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_... (or pk_test_...)
REACT_APP_NOTION_API_KEY=secret_...
REACT_APP_NOTION_DATABASE_ID=abc123...
```

## ✅ Services Configured

- [ ] **Supabase**: Database tables created and RLS configured
- [ ] **Stripe**: Products and prices set up for STARTER/ESTABLISHED tiers  
- [ ] **Notion**: Grant database created and API integration configured
- [ ] **DNS**: CNAME record `apply` → `cname.vercel-dns.com` (already done!)

## ✅ Ready to Deploy!

All your files are ready. Just follow the **SIMPLE-DEPLOYMENT-STEPS.md** guide:

1. **Upload to GitHub** (5 min)
2. **Deploy to Vercel** (10 min)  
3. **Add custom domain** (2 min)
4. **Test everything** (3 min)

**Total time: 20 minutes to go live! 🚀**

Your grant portal will be accessible at https://apply.grantportal.io with all integrations working!