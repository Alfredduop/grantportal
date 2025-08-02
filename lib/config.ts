// Configuration for the Grant Portal Application subdomain
// This runs on apply.grantportal.io while main site runs on grantportal.io
export const config = {
  // Main site configuration (existing Framer site)
  mainSite: {
    url: 'https://grantportal.io',
    name: 'Grant Portal Australia',
  },
  
  // Subdomain configuration (this application)
  subdomain: {
    url: 'https://apply.grantportal.io',
    name: 'Grant Portal Application Centre',
    description: 'Submit your grant application through our streamlined portal. Access premium grant opportunities and expert guidance to secure funding for your organisation.',
  },

  // Framer hosting configuration
  framer: {
    // Since main site is on Framer, subdomain will also be on Framer
    mainProject: 'grantportal.io', // Your existing Framer project
    subdomainProject: 'apply.grantportal.io', // This new Framer project
    
    // DNS settings for Only Domains
    dns: {
      provider: 'Only Domains',
      record: {
        type: 'CNAME',
        name: 'apply',
        // This will be provided by Framer when you add the custom domain
        target: 'hosting-subdomain.framer.com', // Placeholder - use actual value from Framer
        ttl: 300, // 5 minutes for faster updates during setup
      },
    },
  },

  // Social and SEO
  social: {
    ogImage: 'https://grantportal.io/images/grant-application-portal-og.jpg',
    twitterHandle: '@GrantPortalAU',
  },

  // Brand colours (matching your existing orange theme)
  brand: {
    primary: '#ea580c', // orange-600
    primaryHover: '#c2410c', // orange-700
    primaryLight: '#fed7aa', // orange-100
  },

  // Navigation links to main site (won't disrupt main site)
  navigation: [
    { name: 'Home', href: 'https://grantportal.io' },
    { name: 'Grant Database', href: 'https://grantportal.io/grants' },
    { name: 'Services', href: 'https://grantportal.io/services' },
    { name: 'About', href: 'https://grantportal.io/about' },
    { name: 'Contact', href: 'https://grantportal.io/contact' },
  ],

  // Footer links (pointing back to main site)
  footer: {
    quickLinks: [
      { name: 'Home', href: 'https://grantportal.io' },
      { name: 'Grant Database', href: 'https://grantportal.io/grants' },
      { name: 'Services', href: 'https://grantportal.io/services' },
      { name: 'About Us', href: 'https://grantportal.io/about' },
    ],
    support: [
      { name: 'Contact Us', href: 'https://grantportal.io/contact' },
      { name: 'Help Centre', href: 'https://grantportal.io/help' },
      { name: 'Privacy Policy', href: 'https://grantportal.io/privacy' },
      { name: 'Terms of Service', href: 'https://grantportal.io/terms' },
    ],
  },

  // Australian specific settings
  locale: {
    country: 'AU',
    language: 'en',
    currency: 'AUD',
    timeZone: 'Australia/Sydney',
  },

  // Cross-domain considerations
  crossDomain: {
    // If you need to share data between main site and subdomain
    cookieDomain: '.grantportal.io', // Allows cookies to be shared
    
    // CORS settings for API calls between domains
    allowedOrigins: [
      'https://grantportal.io',
      'https://apply.grantportal.io',
      'https://www.grantportal.io',
    ],
    
    // If you want to redirect users from main site to subdomain
    redirectPaths: {
      apply: 'https://apply.grantportal.io',
      application: 'https://apply.grantportal.io',
      'grant-application': 'https://apply.grantportal.io',
    },
  },
};

// Helper to detect if we're on the subdomain vs main domain
export const isDomainSubdomain = () => {
  if (typeof window === 'undefined') return false;
  return window.location.hostname === 'apply.grantportal.io';
};

// Helper to detect if we're on the main domain
export const isDomainMain = () => {
  if (typeof window === 'undefined') return false;
  return window.location.hostname === 'grantportal.io' || window.location.hostname === 'www.grantportal.io';
};

// Helper to get the correct redirect URL based on current domain
export const getRedirectUrl = (path: string) => {
  const currentDomain = typeof window !== 'undefined' ? window.location.hostname : '';
  
  if (currentDomain === 'apply.grantportal.io') {
    return `https://apply.grantportal.io${path}`;
  } else {
    return `https://grantportal.io${path}`;
  }
};