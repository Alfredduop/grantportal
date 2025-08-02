// Framer-specific configuration and helpers
export const framerConfig = {
  // Framer hosting optimizations
  hosting: {
    // Enable Framer's built-in optimizations
    enableImageOptimization: true,
    enableMinification: true,
    enableGzip: true,
    
    // SPA routing configuration for Framer
    spaFallback: '/index.html',
    
    // Custom headers for Framer hosting
    headers: {
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Frame-Options': 'SAMEORIGIN',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
  
  // Domain configuration for apply.grantportal.io
  domain: {
    subdomain: 'apply',
    rootDomain: 'grantportal.io',
    fullDomain: 'apply.grantportal.io',
    
    // SSL and security settings
    forceHttps: true,
    enableHsts: true,
    
    // SEO and meta configuration
    canonicalUrl: 'https://apply.grantportal.io',
    ogImage: 'https://grantportal.io/images/grant-application-portal-og.jpg',
  },
  
  // Only Domains DNS configuration reference
  dns: {
    provider: 'Only Domains',
    records: [
      {
        type: 'CNAME',
        name: 'apply',
        target: 'hosting.framer.com', // This will be provided by Framer
        ttl: 300,
      },
      {
        type: 'TXT',
        name: 'apply', // or _framer-verify.apply
        value: 'framer-verification-token', // Provided by Framer
        ttl: 300,
      },
    ],
  },
  
  // Framer build configuration
  build: {
    buildCommand: 'npm run build',
    outputDirectory: 'build',
    nodeVersion: '18.x',
    environmentVariables: [
      'REACT_APP_SUPABASE_URL',
      'REACT_APP_SUPABASE_ANON_KEY',
      'REACT_APP_STRIPE_PUBLISHABLE_KEY',
      'REACT_APP_NOTION_API_KEY',
      'REACT_APP_NOTION_DATABASE_ID',
      'REACT_APP_GA_ID',
    ],
  },
  
  // Performance monitoring for Framer
  monitoring: {
    enableFramerAnalytics: true,
    enableCustomAnalytics: true,
    enableErrorTracking: true,
    
    // Core Web Vitals thresholds
    performanceThresholds: {
      lcp: 2500, // Largest Contentful Paint
      fid: 100,  // First Input Delay
      cls: 0.1,  // Cumulative Layout Shift
    },
  },
};

// Helper to get Framer-optimized image URLs
export const getFramerImageUrl = (originalUrl: string, options?: {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'jpg' | 'png';
}) => {
  // Check if we're on Framer hosting
  const isFramer = typeof window !== 'undefined' && 
    (window.location.hostname.includes('framer.app') || 
     window.location.hostname === framerConfig.domain.fullDomain);
  
  if (!isFramer) return originalUrl;
  
  const params = new URLSearchParams();
  
  if (options?.width) params.append('w', options.width.toString());
  if (options?.height) params.append('h', options.height.toString());
  if (options?.quality) params.append('q', options.quality.toString());
  if (options?.format) params.append('fm', options.format);
  
  // Default optimizations
  if (!options?.quality) params.append('q', '80');
  params.append('fit', 'crop');
  params.append('auto', 'format');
  
  return params.toString() ? `${originalUrl}?${params.toString()}` : originalUrl;
};

// Helper to configure Framer routing for SPA
export const configureFramerRouting = () => {
  // Ensure all routes are handled by React Router
  if (typeof window !== 'undefined') {
    // Handle browser back/forward navigation
    window.addEventListener('popstate', (event) => {
      // Let React Router handle the navigation
      event.preventDefault();
    });
    
    // Prevent Framer from intercepting internal navigation
    const links = document.querySelectorAll('a[href^="/"]');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = (e.target as HTMLAnchorElement).getAttribute('href');
        if (href && href.startsWith('/') && !href.startsWith('//')) {
          e.preventDefault();
          window.history.pushState({}, '', href);
          // Trigger React Router navigation
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      });
    });
  }
};

// Helper to validate Framer deployment
export const validateFramerDeployment = () => {
  const checks = {
    domain: typeof window !== 'undefined' ? window.location.hostname === framerConfig.domain.fullDomain : false,
    https: typeof window !== 'undefined' ? window.location.protocol === 'https:' : false,
    headers: false, // Will be checked via API call
    performance: false, // Will be checked via performance API
  };
  
  // Check if we have proper headers
  if (typeof window !== 'undefined') {
    fetch(window.location.href, { method: 'HEAD' })
      .then(response => {
        const cacheControl = response.headers.get('cache-control');
        checks.headers = !!cacheControl;
      })
      .catch(() => {
        checks.headers = false;
      });
    
    // Check performance metrics
    if ('performance' in window && 'getEntriesByType' in window.performance) {
      const navigation = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
        checks.performance = loadTime < 3000; // Less than 3 seconds
      }
    }
  }
  
  return checks;
};

// Export Framer-specific constants
export const FRAMER_CONSTANTS = {
  MAX_IMAGE_SIZE: 10 * 1024 * 1024, // 10MB
  SUPPORTED_IMAGE_FORMATS: ['jpg', 'jpeg', 'png', 'webp', 'svg'],
  CACHE_DURATION: 31536000, // 1 year in seconds
  DNS_TTL: 300, // 5 minutes for faster updates during setup
} as const;