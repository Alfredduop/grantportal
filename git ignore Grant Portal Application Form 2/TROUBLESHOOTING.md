# Deployment Troubleshooting Guide

## GitHub Upload Issues

### "File too large" error
**Solution**: Upload in batches
1. Upload core files first: `App.tsx`, `package.json`, `vercel.json`
2. Then upload `components/` folder
3. Finally upload `lib/` and `styles/` folders

### Can't select all files
**Solution**: Use ZIP upload
1. Create a ZIP of your project folder
2. Upload the ZIP file to GitHub
3. GitHub will automatically extract it

## Vercel Build Issues

### Build fails with "Module not found"
**Error**: `Error: Cannot resolve module './components/GrantApplicationForm'`

**Solution**: Check file names match exactly
- Ensure `GrantApplicationForm.tsx` exists in `components/` folder
- Check capitalization matches imports in `App.tsx`

### Build fails with "Environment variable undefined"
**Error**: Build succeeds but app shows errors about undefined variables

**Solution**: Add all environment variables in Vercel
1. Go to Project Settings → Environment Variables
2. Add each `REACT_APP_*` variable
3. Redeploy (Deployments → ⋯ → Redeploy)

### Build command not found
**Error**: `npm: command not found` or `build script not found`

**Solution**: Check `package.json` has correct scripts:
```json
{
  "scripts": {
    "build": "vite build",
    "dev": "vite"
  }
}
```

## Domain Issues

### Custom domain shows "404 - Not Found"
**Cause**: DNS not propagated yet

**Solution**: 
1. Wait 10-30 minutes for DNS propagation
2. Test with: https://dnschecker.org
3. Search for: `apply.grantportal.io`
4. Should show `cname.vercel-dns.com` worldwide

### Domain shows "Certificate error"
**Cause**: SSL certificate still being issued

**Solution**: 
1. Wait 10-30 minutes for SSL provisioning
2. Check Vercel dashboard shows "Valid Configuration"
3. Force refresh browser (Ctrl+F5)

### Domain redirects to wrong site
**Cause**: CNAME pointing to wrong target

**Solution**: Update CNAME record
1. Go to your DNS provider (Only Domains)
2. Edit CNAME record for `apply`
3. Ensure target is: `cname.vercel-dns.com`
4. Save and wait for propagation

## Application Issues

### Form submission doesn't work
**Symptoms**: Form submits but no data in Supabase

**Check**:
1. Supabase URL/key are correct in Vercel environment variables
2. Supabase RLS policies allow INSERT
3. Browser console for JavaScript errors

### Stripe payment buttons don't appear
**Symptoms**: Subscription tiers show but no payment buttons

**Check**:
1. `REACT_APP_STRIPE_PUBLISHABLE_KEY` is set in Vercel
2. Stripe products/prices are created and active
3. Browser console for Stripe errors

### Grant opportunities don't load
**Symptoms**: "Loading grants..." never completes

**Check**:
1. `REACT_APP_NOTION_API_KEY` and `REACT_APP_NOTION_DATABASE_ID` are correct
2. Notion integration has access to the database
3. Notion database is shared with the integration

## Quick Fixes

### App shows blank white screen
**Solution**: Check browser console (F12)
- Look for JavaScript errors
- Usually environment variable issues

### CSS/styling looks broken
**Solution**: Hard refresh browser
- Windows: `Ctrl + F5`
- Mac: `Cmd + Shift + R`

### Changes not showing after redeploy
**Solution**: 
1. Check deployment completed successfully in Vercel
2. Clear browser cache
3. Try incognito/private browsing mode

## Need Help?

### Vercel Support Resources:
- **Documentation**: https://vercel.com/docs
- **Community**: https://github.com/vercel/vercel/discussions
- **Status**: https://vercel-status.com

### Quick Debug Commands:
```bash
# Test domain resolution
nslookup apply.grantportal.io

# Test SSL certificate
curl -I https://apply.grantportal.io

# Test site response
curl https://apply.grantportal.io
```

### Common Success Indicators:
- ✅ Vercel dashboard shows "Deployed" with green checkmark
- ✅ Domain shows "Valid Configuration" 
- ✅ Browser shows green padlock (SSL working)
- ✅ No console errors in browser developer tools
- ✅ Form submission creates records in Supabase
- ✅ Subscription tiers load with Stripe pricing
- ✅ Grant opportunities populate from Notion

**Most issues resolve within 30 minutes due to DNS propagation and SSL certificate generation.** ⏰