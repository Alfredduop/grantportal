import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Check, Loader2, Star, Zap } from 'lucide-react';
import { getSubscriptionTiersByInterval, calculateYearlySavings, createCheckoutSession, type SubscriptionTier } from '../lib/stripe';
import { toast } from 'sonner@2.0.3';

interface SubscriptionTiersProps {
  userEmail?: string;
  currentTier?: string;
  onTierSelected?: (tier: SubscriptionTier) => void;
}

export function SubscriptionTiers({ userEmail, currentTier = 'free', onTierSelected }: SubscriptionTiersProps) {
  const [loadingTier, setLoadingTier] = useState<string | null>(null);
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('year');

  const handleSubscribe = async (tier: SubscriptionTier) => {
    if (!userEmail && tier.id !== 'free') {
      toast("Email required", {
        description: "Please complete the grant application form first to subscribe.",
      });
      return;
    }

    if (tier.id === 'free') {
      onTierSelected?.(tier);
      return;
    }

    setLoadingTier(tier.id);
    
    try {
      await createCheckoutSession(tier.stripePriceId, userEmail!);
    } catch (error) {
      console.error('Subscription error:', error);
      toast("Subscription failed", {
        description: "There was an error processing your subscription. Please try again.",
      });
    } finally {
      setLoadingTier(null);
    }
  };

  const getTierIcon = (tierId: string) => {
    if (tierId.includes('established')) {
      return <Star className="w-5 h-5" />;
    } else if (tierId.includes('starter')) {
      return <Zap className="w-5 h-5" />;
    }
    return <Check className="w-5 h-5" />;
  };

  const renderTiers = (interval: 'month' | 'year') => {
    const tiers = getSubscriptionTiersByInterval(interval);
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {tiers.map((tier) => {
          const isCurrentTier = currentTier === tier.id;
          const isPopular = tier.isPopular;
          const savings = interval === 'year' ? calculateYearlySavings(tier) : null;
          
          return (
            <Card 
              key={tier.id} 
              className={`relative bg-white border-gray-200 ${isPopular ? 'scale-105 shadow-lg border-2' : ''} ${isCurrentTier ? 'border-green-500' : ''}`}
            >
              {/* Save Badge */}
              {tier.saveBadge && (
                <div className="absolute -top-3 left-4">
                  <Badge className="bg-orange-100 text-orange-600 border-orange-200 px-3 py-1 rounded-full text-xs font-medium">
                    {tier.saveBadge}
                  </Badge>
                </div>
              )}

              {/* Savings Badge for Yearly */}
              {savings && (
                <div className="absolute -top-3 left-4">
                  <Badge className="bg-green-100 text-green-600 border-green-200 px-3 py-1 rounded-full text-xs font-medium">
                    Save ${savings.amount} ({savings.percentage}%)
                  </Badge>
                </div>
              )}

              {/* Popular Badge */}
              {isPopular && (
                <div className="absolute -top-3 right-4">
                  <Badge className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="pt-8 pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                  {tier.name}
                </CardTitle>
                
                <div className="mb-4">
                  {tier.price === 0 ? (
                    <span className="text-4xl font-bold text-gray-900">Free</span>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="text-orange-600 text-4xl font-bold">
                        ${tier.price}
                      </span>
                      <span className="text-gray-600 text-lg">
                        /{tier.interval === 'year' ? 'Year' : 'Month'}
                      </span>
                    </div>
                  )}
                  
                  {/* Monthly equivalent for yearly plans */}
                  {tier.interval === 'year' && tier.price > 0 && (
                    <p className="text-sm text-gray-500 mt-1">
                      ${Math.round(tier.price / 12)}/month billed annually
                    </p>
                  )}
                </div>
                
                {tier.description && (
                  <CardDescription className="text-gray-600 text-sm">
                    {tier.description}
                  </CardDescription>
                )}
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Includes:</h4>
                  <ul className="space-y-3">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                        <span className="text-sm text-gray-700 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button
                  className={`w-full py-3 px-6 rounded-full text-white font-medium transition-all duration-200 ${
                    isCurrentTier 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : tier.id === 'free'
                        ? 'bg-gray-600 hover:bg-gray-700'
                        : 'bg-orange-600 hover:bg-orange-700 shadow-lg hover:shadow-xl'
                  }`}
                  onClick={() => handleSubscribe(tier)}
                  disabled={isCurrentTier || loadingTier === tier.id}
                  variant={tier.id === 'free' ? 'outline' : 'default'}
                  style={tier.id !== 'free' && !isCurrentTier ? {
                    backgroundColor: '#ea580c',
                    borderColor: '#ea580c'
                  } : undefined}
                >
                  {loadingTier === tier.id && (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  )}
                  {isCurrentTier 
                    ? 'Current Plan' 
                    : tier.id === 'free' 
                      ? 'Continue with Free' 
                      : 'Get access'
                  }
                </Button>
                
                {isCurrentTier && currentTier !== 'free' && (
                  <p className="text-center text-xs text-gray-500 mt-2">
                    Manage your subscription in the billing portal
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Billing Toggle */}
      <div className="flex justify-center">
        <Tabs value={billingInterval} onValueChange={(value) => setBillingInterval(value as 'month' | 'year')} defaultValue="year" className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-2 bg-gray-100">
            <TabsTrigger value="month" className="text-sm">
              Monthly
            </TabsTrigger>
            <TabsTrigger value="year" className="text-sm relative">
              <span>Yearly</span>
              <Badge className="ml-2 bg-green-100 text-green-600 text-xs px-2 py-0.5">
                Save up to 20%
              </Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Subscription Tiers */}
      {renderTiers(billingInterval)}
    </div>
  );
}