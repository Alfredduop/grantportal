import { loadStripe } from '@stripe/stripe-js';

// Replace with your actual Stripe publishable key
const stripePromise = loadStripe('pk_test_YOUR_STRIPE_PUBLISHABLE_KEY_HERE');

export { stripePromise };

// Subscription tier definitions
export interface SubscriptionTier {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  features: string[];
  stripePriceId: string;
  saveBadge?: string;
  isPopular?: boolean;
}

export const subscriptionTiers: SubscriptionTier[] = [
  {
    id: 'free',
    name: 'Free Access',
    description: 'Basic grant application submission',
    price: 0,
    currency: 'AUD',
    interval: 'month',
    features: [
      'Submit grant applications',
      'Basic application tracking',
      'Email notifications',
      'Limited grant database preview',
    ],
    stripePriceId: '',
  },
  // Monthly Options
  {
    id: 'starter-monthly',
    name: 'STARTER',
    price: 49,
    currency: 'AUD',
    interval: 'month',
    features: [
      'Personalised in-depth grant alert comparison report sent monthly',
      'Access to full Grant Portal',
      '2 Grant strategy sessions per year with our specialist writers/consultants',
      'On-going support',
      "20% Discounted 'Get help writing' fee",
    ],
    stripePriceId: 'prod_YOUR_STARTER_MONTHLY_STRIPE_ID_HERE',
  },
  {
    id: 'established-monthly',
    name: 'ESTABLISHED',
    price: 189,
    currency: 'AUD',
    interval: 'month',
    features: [
      'Personalised in-depth grant alert comparison report sent fortnightly',
      'Access to full grant portal',
      'DIY grant & R&D review',
      '4 Grant strategy sessions per year with specialist writers/consultants',
      'Dedicated account specialist',
      "50% Discounted 'Get help writing' fee",
      'Award submissions',
    ],
    stripePriceId: 'prod_YOUR_ESTABLISHED_MONTHLY_STRIPE_ID_HERE',
    isPopular: true,
  },
  // Yearly Options (with savings)
  {
    id: 'starter-yearly',
    name: 'STARTER',
    price: 499,
    currency: 'AUD',
    interval: 'year',
    features: [
      'Personalised in-depth grant alert comparison report sent monthly',
      'Access to full Grant Portal',
      '2 Grant strategy sessions per year with our specialist writers/consultants',
      'On-going support',
      "20% Discounted 'Get help writing' fee",
    ],
    stripePriceId: 'prod_RjYtQvv2WoWGTX',
    saveBadge: 'Save 15% Now!',
  },
  {
    id: 'established-yearly',
    name: 'ESTABLISHED',
    price: 1899,
    currency: 'AUD',
    interval: 'year',
    features: [
      'Personalised in-depth grant alert comparison report sent fortnightly',
      'Access to full grant portal',
      'DIY grant & R&D review',
      '4 Grant strategy sessions per year with specialist writers/consultants',
      'Dedicated account specialist',
      "50% Discounted 'Get help writing' fee",
      'Award submissions',
    ],
    stripePriceId: 'prod_RjYuL4JGdGffZ9',
    saveBadge: 'Save 20% Now!',
    isPopular: true,
  },
];

// Create Stripe checkout session
export async function createCheckoutSession(priceId: string, userEmail: string) {
  try {
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        priceId,
        customerEmail: userEmail,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create checkout session');
    }

    const { sessionId } = await response.json();
    
    const stripe = await stripePromise;
    if (!stripe) {
      throw new Error('Stripe failed to load');
    }

    const { error } = await stripe.redirectToCheckout({ sessionId });
    
    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
}

// Get subscription tiers filtered by billing interval
export function getSubscriptionTiersByInterval(interval: 'month' | 'year'): SubscriptionTier[] {
  if (interval === 'month') {
    return subscriptionTiers.filter(tier => 
      tier.id === 'free' || tier.id.includes('monthly')
    );
  } else {
    return subscriptionTiers.filter(tier => 
      tier.id === 'free' || tier.id.includes('yearly')
    );
  }
}

// Calculate savings for yearly plans
export function calculateYearlySavings(tier: SubscriptionTier): { amount: number; percentage: number } | null {
  if (tier.interval !== 'year') return null;
  
  const baseName = tier.name;
  const monthlyTier = subscriptionTiers.find(t => 
    t.name === baseName && t.interval === 'month'
  );
  
  if (!monthlyTier) return null;
  
  const yearlyTotal = tier.price;
  const monthlyTotal = monthlyTier.price * 12;
  const savings = monthlyTotal - yearlyTotal;
  const percentage = Math.round((savings / monthlyTotal) * 100);
  
  return { amount: savings, percentage };
}

// Manage billing portal
export async function redirectToBillingPortal(customerId: string) {
  try {
    const response = await fetch('/api/billing-portal', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ customerId }),
    });

    if (!response.ok) {
      throw new Error('Failed to create billing portal session');
    }

    const { url } = await response.json();
    window.location.href = url;
  } catch (error) {
    console.error('Error redirecting to billing portal:', error);
    throw error;
  }
}