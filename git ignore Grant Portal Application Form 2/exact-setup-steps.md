# Exact Setup Steps for apply.grantportal.io

## Step 1: Get DNS Target from Framer (5 minutes)

### 1.1 Access Your Existing Framer Project
1. **Go to**: https://framer.com
2. **Login** to your account
3. **Click on your existing `grantportal.io` project**

### 1.2 Add Custom Domain
1. **In project dashboard**, click **"Settings"** (gear icon in top right)
2. **Click "Custom Domains"** in the left sidebar
3. **You should see**: `grantportal.io` already listed
4. **Click "Add Domain"** button (blue button at top right)
5. **Enter exactly**: `apply.grantportal.io`
6. **Click "Add Domain"**

### 1.3 Get DNS Information
Framer will show you:
```
Domain: apply.grantportal.io
Status: Pending verification
DNS Target: hosting.framer.com (or similar)
```

**IMPORTANT**: Copy the exact DNS target shown. It might be:
- `hosting.framer.com`
- `hosting-[number].framer.com`
- An IP address like `76.76.19.X`

## Step 2: Add Exact CNAME Record in Only Domains (5 minutes)

### 2.1 Access Only Domains DNS
1. **Go to**: https://onlydomains.com
2. **Login** with your credentials
3. **Click "My Domains"** in top navigation
4. **Find and click**: `grantportal.io`
5. **Look for one of these options**:
   - "DNS Management"
   - "Manage DNS"
   - "DNS Records"
   - "Advanced DNS"

### 2.2 Add CNAME Record
**Click "Add Record" or "+" button**, then enter exactly:

```
Record Type: CNAME
Name/Host: apply
Target/Points to: [paste the exact DNS target from Framer]
TTL: 300
```

**Example of what it should look like**:
```
Type: CNAME
Name: apply
Value: hosting.framer.com
TTL: 300 seconds
```

### 2.3 Save the Record
- **Click "Save"** or "Add Record"
- **You should see the record added to your DNS list**

### 2.4 Verify Your DNS Records Look Like This:
```
@ (root)    CNAME    hosting.framer.com    [existing]
www         CNAME    hosting.framer.com    [existing]
apply       CNAME    hosting.framer.com    [NEW - just added]
```

## Step 3: Verify Domain in Framer (5-30 minutes)

### 3.1 Wait for DNS Propagation
- **Wait 5-30 minutes** for DNS to propagate
- **Check with**: `nslookup apply.grantportal.io`

### 3.2 Verify in Framer
1. **Return to Framer** → **Settings** → **Custom Domains**
2. **Next to `apply.grantportal.io`**, click **"Verify"**
3. **Status should change to**: ✅ Verified

### 3.3 Your Domain List Should Show:
```
✅ grantportal.io (Primary)
✅ apply.grantportal.io (Verified)
```

## Step 4: Upload React Application to Framer

### 4.1 Prepare Your React Build
```bash
# In your project directory
npm run build
```

### 4.2 Configure Domain Routing in Framer
1. **In Framer project settings**, look for:
   - "Domain Routing"
   - "Custom Routes"
   - "Path Configuration"
   - "Site Structure"

2. **Configure routing**:
   ```
   grantportal.io → / (your existing Framer site)
   apply.grantportal.io → /react-app/ (uploaded React files)
   ```

### 4.3 Upload React Files
**Option A: File Upload**
1. **Go to "Assets" or "Files"** in Framer sidebar
2. **Create folder**: `react-app`
3. **Upload your `build/` folder contents**

**Option B: GitHub Integration** (if available)
1. **Connect your GitHub repository**
2. **Set build path**: `build/`
3. **Configure subdomain to serve from build**

## Exact Only Domains Interface Locations

### Finding DNS Management
Look for these exact menu items in Only Domains:

**Main Dashboard:**
- "DNS" tab
- "Domain Management" → "DNS Records"
- "Advanced Features" → "DNS Management"

**Domain Details Page:**
- "DNS Records" button
- "Manage DNS" link
- "Edit DNS" option

### DNS Record Form Fields
When adding the CNAME record, these are the exact field names you might see:

**Common Field Names:**
```
Record Type: [dropdown] → Select "CNAME"
Host/Name: apply
Points to/Target/Value: [DNS target from Framer]
TTL: 300 or "5 minutes"
```

**Alternative Field Names:**
```
Type: CNAME
Subdomain: apply
Destination: [DNS target from Framer]
Time to Live: 300
```

## Verification Commands

### Check DNS Propagation
```bash
# Check if subdomain resolves
nslookup apply.grantportal.io

# Check CNAME record specifically
dig apply.grantportal.io CNAME

# Check both domains point to same place
dig grantportal.io
dig apply.grantportal.io
```

### Expected Results
```bash
$ nslookup apply.grantportal.io
Server:     8.8.8.8
Address:    8.8.8.8#53

apply.grantportal.io    canonical name = hosting.framer.com.
hosting.framer.com      internet address = 76.76.19.XXX
```

## Troubleshooting Exact Locations

### If DNS Management Not Found in Only Domains:
1. **Check main account dashboard** for "Domain List"
2. **Click the domain name** (not just checkbox)
3. **Look for tabs**: "DNS", "Records", "Settings"
4. **Try clicking the gear/settings icon** next to domain

### If CNAME Option Not Available:
1. **Look for "Advanced DNS"** or "Custom Records"
2. **Try "A Record"** instead and contact support for CNAME
3. **Contact Only Domains support**: https://onlydomains.com/contact

### If Framer Domain Won't Verify:
1. **Double-check CNAME target matches exactly**
2. **Wait up to 48 hours** for global DNS propagation
3. **Try different DNS checker**: https://dnschecker.org
4. **Contact Framer support** with domain details

## Success Confirmation

### You'll know it's working when:
1. ✅ **Only Domains DNS**: Shows CNAME record for `apply`
2. ✅ **Framer Dashboard**: Shows `apply.grantportal.io` as verified
3. ✅ **Browser Test**: `https://apply.grantportal.io` loads (may show 404 initially)
4. ✅ **SSL Certificate**: Green padlock appears (within 24 hours)

### Timeline Expectations:
- **DNS Record Addition**: Immediate
- **DNS Propagation**: 5-30 minutes
- **Framer Verification**: 5-60 minutes after propagation
- **SSL Certificate**: 1-24 hours
- **React App Live**: After file upload + routing configuration

## Support Contacts

**Only Domains Support:**
- Email: support@onlydomains.com
- Phone: Check your Only Domains account for local number
- Live Chat: Available in Only Domains dashboard

**Framer Support:**
- Help Center: https://framer.com/support
- Email: support@framer.com
- Community: https://framer.community

This setup will add `apply.grantportal.io` to your existing Framer project without affecting your main `grantportal.io` site.