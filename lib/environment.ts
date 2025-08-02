// Environment configuration for Framer hosting deployment
export const environment = {
  // Determine if we're in production (Framer automatically sets NODE_ENV)
  isProduction: process.env.NODE_ENV === 'production',
  
  // Get the current domain
  domain: typeof window !== 'undefined' ? window.location.hostname : '',
  
  // Check if we're on the subdomain
  isSubdomain: typeof window !== 'undefined' ? window.location.hostname === 'apply.grantportal.io' : false,
  
  // Check if we're on Framer hosting
  isFramerHosted: typeof window !== 'undefined' ? window.location.hostname.includes('framer.app') || window.location.hostname === 'apply.grantportal.io' : false,
  
  // API URLs - these will be set in Framer's environment variables
  supabase: {
    url: process.env.REACT_APP_SUPABASE_URL || '',
    anonKey: process.env.REACT_APP_SUPABASE_ANON_KEY || '',
  },
  
  stripe: {
    publishableKey: process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '',
  },
  
  notion: {
    apiKey: process.env.REACT_APP_NOTION_API_KEY || '',
    databaseId: process.env.REACT_APP_NOTION_DATABASE_ID || '',
  },
  
  // Analytics and tracking (configured in Framer)
  analytics: {
    googleAnalyticsId: process.env.REACT_APP_GA_ID || '',
    framerAnalytics: true, // Framer has built-in analytics
  },
  
  // Framer-specific settings
  framer: {
    // Enable Framer's built-in optimizations
    imageOptimization: true,
    // Cache control for better performance
    cacheControl: 'public, max-age=31536000, immutable',
  },
};

// Helper function to get the correct redirect URL for Stripe (Framer hosting compatible)
export const getStripeSuccessUrl = () => {
  if (typeof window === 'undefined') return 'https://apply.grantportal.io?subscription=success';
  
  const baseUrl = environment.isProduction && environment.isSubdomain
    ? 'https://apply.grantportal.io' 
    : window.location.origin;
  return `${baseUrl}?subscription=success`;
};

export const getStripeCancelUrl = () => {
  if (typeof window === 'undefined') return 'https://apply.grantportal.io?subscription=cancelled';
  
  const baseUrl = environment.isProduction && environment.isSubdomain
    ? 'https://apply.grantportal.io' 
    : window.location.origin;
  return `${baseUrl}?subscription=cancelled`;
};

// Helper to get the correct webhook URL for Stripe (important for Framer hosting)
export const getStripeWebhookUrl = () => {
  if (environment.isProduction && environment.isSubdomain) {
    return 'https://apply.grantportal.io/api/stripe/webhook';
  }
  return `${window.location.origin}/api/stripe/webhook`;
};

// Framer-specific optimization helpers
export const getOptimizedImageUrl = (imageUrl: string, width?: number, height?: number) => {
  // Framer automatically optimizes images, but we can add parameters if needed
  if (!environment.isFramerHosted) return imageUrl;
  
  const params = new URLSearchParams();
  if (width) params.append('w', width.toString());
  if (height) params.append('h', height.toString());
  params.append('fit', 'crop');
  params.append('q', '80');
  
  return params.toString() ? `${imageUrl}?${params.toString()}` : imageUrl;
};

// Helper to check if all required environment variables are set
export const validateEnvironment = () => {
  const missing = [];
  const warnings = [];
  
  // Critical environment variables
  if (!environment.supabase.url) missing.push('REACT_APP_SUPABASE_URL');
  if (!environment.supabase.anonKey) missing.push('REACT_APP_SUPABASE_ANON_KEY');
  if (!environment.stripe.publishableKey) missing.push('REACT_APP_STRIPE_PUBLISHABLE_KEY');
  
  // Optional but recommended
  if (!environment.notion.apiKey) warnings.push('REACT_APP_NOTION_API_KEY (optional)');
  if (!environment.notion.databaseId) warnings.push('REACT_APP_NOTION_DATABASE_ID (optional)');
  if (!environment.analytics.googleAnalyticsId) warnings.push('REACT_APP_GA_ID (optional)');
  
  if (missing.length > 0) {
    console.error('❌ Missing critical environment variables:', missing);
    console.error('Please configure these in your Framer project settings > Environment Variables');
    return false;
  }
  
  if (warnings.length > 0) {
    console.warn('⚠️ Optional environment variables not set:', warnings);
  }
  
  if (environment.isFramerHosted && environment.isProduction) {
    console.log('✅ Running on Framer hosting with custom domain');
  }
  
  return true;
};

// Debug helper for development
export const getEnvironmentInfo = () => {
  return {
    platform: environment.isFramerHosted ? 'Framer' : 'Other',
    domain: environment.domain,
    isProduction: environment.isProduction,
    isSubdomain: environment.isSubdomain,
    hasSupabase: !!environment.supabase.url,
    hasStripe: !!environment.stripe.publishableKey,
    hasNotion: !!environment.notion.apiKey,
    hasAnalytics: !!environment.analytics.googleAnalyticsId,
  };
};

// Call validation on module load in development
if (typeof window !== 'undefined' && !environment.isProduction) {
  validateEnvironment();
  console.log('🔧 Environment Info:', getEnvironmentInfo());
}