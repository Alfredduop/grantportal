# Integrating apply.grantportal.io with Main Site

## Overview
This document explains how to link your main `grantportal.io` site to the new `apply.grantportal.io` subdomain without disrupting your existing site.

## Adding Links to Main Site

### Option 1: Direct Links
Add these links to your main `grantportal.io` site:

```html
<!-- CTA Button on main site -->
<a href="https://apply.grantportal.io" class="btn btn-primary">
  Apply for Grants
</a>

<!-- Navigation menu item -->
<a href="https://apply.grantportal.io" target="_blank">
  Grant Application Portal
</a>

<!-- In grant listings or services pages -->
<a href="https://apply.grantportal.io" class="apply-now-btn">
  Start Application →
</a>
```

### Option 2: Framer Link Components
If your main site is built in Framer, use these settings:

**Link Component Settings:**
- **URL**: `https://apply.grantportal.io`
- **Target**: `_blank` (opens in new tab) or `_self` (same tab)
- **Rel**: `noopener noreferrer` (for security)

### Option 3: JavaScript Redirects
For dynamic linking or tracking:

```javascript
// Redirect to application portal
function redirectToApplication() {
  window.location.href = 'https://apply.grantportal.io';
}

// Open in new tab with tracking
function openApplication() {
  // Add analytics tracking if needed
  gtag('event', 'click', {
    'event_category': 'Grant Application',
    'event_label': 'Portal Access'
  });
  
  window.open('https://apply.grantportal.io', '_blank');
}
```

## Recommended Integration Points

### 1. Main Navigation
Add "Apply Now" or "Grant Application" link to your main navigation menu.

### 2. Homepage CTA
Add a prominent call-to-action button on your homepage:
```html
<section class="hero-cta">
  <h2>Ready to Apply for Grants?</h2>
  <p>Use our streamlined application portal to submit your grant application and access premium opportunities.</p>
  <a href="https://apply.grantportal.io" class="btn-large btn-primary">
    Start Your Application
  </a>
</section>
```

### 3. Grant Listings
On each grant opportunity, add an application link:
```html
<div class="grant-card">
  <h3>Grant Name</h3>
  <p>Grant description...</p>
  <a href="https://apply.grantportal.io" class="btn btn-secondary">
    Apply Now
  </a>
</div>
```

### 4. Services Page
Link to the application portal from your services page:
```html
<div class="service-item">
  <h3>Grant Application Assistance</h3>
  <p>Get expert help with your grant applications through our streamlined portal.</p>
  <a href="https://apply.grantportal.io">Access Application Portal →</a>
</div>
```

## URL Parameters for Tracking

You can add URL parameters to track where users are coming from:

```html
<!-- From homepage -->
<a href="https://apply.grantportal.io?ref=homepage">Apply Now</a>

<!-- From grant listing -->
<a href="https://apply.grantportal.io?ref=grant-listing&grant=business-innovation">Apply for This Grant</a>

<!-- From services page -->
<a href="https://apply.grantportal.io?ref=services">Start Application</a>
```

Then in your React app, you can track these:

```javascript
// In your React application
useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  const ref = urlParams.get('ref');
  const grant = urlParams.get('grant');
  
  if (ref) {
    // Track referral source
    console.log('User came from:', ref);
    
    // Send to analytics
    gtag('event', 'page_view', {
      'custom_parameter': ref,
      'source': 'main_site'
    });
  }
}, []);
```

## SEO Considerations

### 1. Internal Linking
Make sure your main site has proper internal links to the subdomain:

```html
<!-- In your main site's footer or sitemap -->
<a href="https://apply.grantportal.io">Grant Application Portal</a>
```

### 2. Canonical URLs
The subdomain should reference the main site where appropriate:

```html
<!-- In apply.grantportal.io head -->
<link rel="canonical" href="https://apply.grantportal.io" />
<meta property="og:url" content="https://apply.grantportal.io" />
```

### 3. Structured Data
Add structured data to link the subdomain to your main organization:

```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Grant Portal Application Centre",
  "url": "https://apply.grantportal.io",
  "provider": {
    "@type": "Organization",
    "name": "Grant Portal Australia",
    "url": "https://grantportal.io"
  }
}
```

## Analytics Setup

### 1. Shared Google Analytics
Use the same GA4 property for both domains:

**Main Site (grantportal.io):**
```javascript
gtag('config', 'GA_MEASUREMENT_ID', {
  'custom_map': {'custom_parameter_1': 'source_domain'}
});
```

**Subdomain (apply.grantportal.io):**
```javascript
gtag('config', 'GA_MEASUREMENT_ID', {
  'custom_map': {'custom_parameter_1': 'subdomain'}
});
```

### 2. Cross-Domain Tracking
If you want to track user journeys across both domains:

```javascript
// Configure cross-domain tracking
gtag('config', 'GA_MEASUREMENT_ID', {
  'linker': {
    'domains': ['grantportal.io', 'apply.grantportal.io']
  }
});
```

## Testing the Integration

### 1. Link Testing
- [ ] All links from main site to subdomain work
- [ ] Links open in appropriate window/tab
- [ ] URL parameters are preserved
- [ ] No broken links or redirects

### 2. User Flow Testing
- [ ] User can navigate from main site to application
- [ ] Application process works smoothly
- [ ] User can return to main site from application
- [ ] Cross-domain cookies work if implemented

### 3. SEO Testing
- [ ] Search engines can crawl links between domains
- [ ] Structured data is valid
- [ ] Meta tags are correct on subdomain
- [ ] Analytics tracking works across domains

## Maintenance

### Regular Checks
1. **Monthly**: Verify all links between domains work
2. **Quarterly**: Check analytics data for cross-domain tracking
3. **As needed**: Update links when main site content changes

### Updates
When you update content on the main site:
- Ensure links to subdomain are maintained
- Update any promotional content that mentions the application portal
- Keep navigation menus synchronized

This integration allows your subdomain to work seamlessly with your main site while maintaining complete separation of the applications.