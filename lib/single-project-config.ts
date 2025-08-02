// Configuration for single Framer project with subdomain routing
export const singleProjectConfig = {
  // Domain configuration
  domains: {
    main: 'grantportal.io',
    subdomain: 'apply.grantportal.io',
    localhost: 'localhost:3000', // For development
  },

  // Routing configuration for Framer
  routing: {
    // Main domain serves the original Framer site
    mainSite: {
      domain: 'grantportal.io',
      path: '/',
      content: 'main-framer-site',
    },
    
    // Subdomain serves the React application
    reactApp: {
      domain: 'apply.grantportal.io',
      path: '/',
      content: 'react-grant-portal',
    },
  },

  // Framer project configuration
  framer: {
    // Both domains in the same project
    customDomains: [
      'grantportal.io',
      'apply.grantportal.io',
    ],
    
    // File structure in Framer project
    structure: {
      root: '/', // Main Framer site
      reactApp: '/react-app/', // React application folder
      assets: '/assets/', // Shared assets
      uploads: '/uploads/', // Upload folder for React build
    },
    
    // Build configuration for React app
    build: {
      command: 'npm run build',
      outputDirectory: 'build',
      uploadPath: '/react-app/',
      
      // Environment variables (set in Framer dashboard)
      envVars: [
        'REACT_APP_SUPABASE_URL',
        'REACT_APP_SUPABASE_ANON_KEY',
        'REACT_APP_STRIPE_PUBLISHABLE_KEY',
        'REACT_APP_NOTION_API_KEY',
        'REACT_APP_NOTION_DATABASE_ID',
        'REACT_APP_GA_ID',
      ],
    },
  },

  // DNS configuration for Only Domains
  dns: {
    provider: 'Only Domains',
    domain: 'grantportal.io',
    
    // Records needed (subdomain only, main domain already exists)
    records: [
      {
        type: 'CNAME',
        name: 'apply',
        target: 'hosting.framer.com', // Will be provided by Framer
        ttl: 300,
        description: 'Subdomain for React application',
      },
    ],
    
    // Existing records (don't modify these)
    existingRecords: [
      {
        type: 'CNAME',
        name: '@',
        target: 'hosting.framer.com',
        description: 'Main domain (already configured)',
      },
      {
        type: 'CNAME',
        name: 'www',
        target: 'hosting.framer.com',
        description: 'WWW subdomain (already configured)',
      },
    ],
  },

  // Cross-domain configuration
  crossDomain: {
    // Allow cookies to be shared between domains
    cookieDomain: '.grantportal.io',
    
    // CORS configuration
    allowedOrigins: [
      'https://grantportal.io',
      'https://apply.grantportal.io',
      'https://www.grantportal.io',
    ],
    
    // Analytics tracking across domains
    analytics: {
      sharedProperty: true,
      crossDomainTracking: true,
    },
  },

  // SEO configuration
  seo: {
    // Canonical URLs
    canonicals: {
      mainSite: 'https://grantportal.io',
      application: 'https://apply.grantportal.io',
    },
    
    // Meta tags for subdomain
    subdomain: {
      title: 'Grant Application Portal | Grant Portal Australia',
      description: 'Submit your grant application through our streamlined 5-step portal. Complete your application and access premium grant opportunities.',
      ogImage: 'https://grantportal.io/images/grant-application-portal-og.jpg',
      twitterCard: 'summary_large_image',
    },
    
    // Structured data linking
    organization: {
      name: 'Grant Portal Australia',
      url: 'https://grantportal.io',
      applicationUrl: 'https://apply.grantportal.io',
    },
  },

  // Performance configuration
  performance: {
    // Shared assets between domains
    sharedAssets: [
      'fonts',
      'images',
      'icons',
    ],
    
    // Caching strategy
    caching: {
      staticAssets: '31536000', // 1 year
      htmlPages: '3600', // 1 hour
      apiResponses: '300', // 5 minutes
    },
    
    // Loading optimization
    optimization: {
      lazyLoadImages: true,
      minifyAssets: true,
      enableGzip: true,
    },
  },
};

// Helper functions for the single project setup
export const helpers = {
  // Detect current domain context
  getDomainContext: () => {
    if (typeof window === 'undefined') return 'server';
    
    const hostname = window.location.hostname;
    
    if (hostname === singleProjectConfig.domains.subdomain) return 'subdomain';
    if (hostname === singleProjectConfig.domains.main) return 'main';
    if (hostname.includes('localhost')) return 'development';
    
    return 'unknown';
  },

  // Get correct URLs based on context
  getUrl: (type: 'home' | 'application' | 'main') => {
    const context = helpers.getDomainContext();
    
    switch (type) {
      case 'home':
        return context === 'subdomain' 
          ? `https://${singleProjectConfig.domains.main}` 
          : '/';
      
      case 'application':
        return `https://${singleProjectConfig.domains.subdomain}`;
      
      case 'main':
        return `https://${singleProjectConfig.domains.main}`;
      
      default:
        return '/';
    }
  },

  // Check if current domain should render React app
  shouldRenderReactApp: () => {
    const context = helpers.getDomainContext();
    return context === 'subdomain' || context === 'development';
  },

  // Get navigation configuration based on domain
  getNavigation: (isSubdomain: boolean) => {
    if (isSubdomain) {
      return [
        { name: 'Home', href: helpers.getUrl('main'), external: true },
        { name: 'Grant Database', href: `${helpers.getUrl('main')}/grants`, external: true },
        { name: 'Services', href: `${helpers.getUrl('main')}/services`, external: true },
        { name: 'About', href: `${helpers.getUrl('main')}/about`, external: true },
        { name: 'Contact', href: `${helpers.getUrl('main')}/contact`, external: true },
      ];
    }
    
    return [
      { name: 'Home', href: '/', external: false },
      { name: 'Grants', href: '/grants', external: false },
      { name: 'Services', href: '/services', external: false },
      { name: 'Apply Now', href: helpers.getUrl('application'), external: true },
    ];
  },

  // Validate setup
  validateSetup: () => {
    const issues = [];
    const warnings = [];
    
    // Check environment variables
    const requiredEnvVars = singleProjectConfig.framer.build.envVars;
    requiredEnvVars.forEach(envVar => {
      if (!process.env[envVar]) {
        issues.push(`Missing environment variable: ${envVar}`);
      }
    });
    
    // Check domain context
    const context = helpers.getDomainContext();
    if (context === 'unknown') {
      warnings.push('Unknown domain context - check domain configuration');
    }
    
    return {
      valid: issues.length === 0,
      issues,
      warnings,
      context,
    };
  },
};

// Export the configuration and helpers
export default singleProjectConfig;