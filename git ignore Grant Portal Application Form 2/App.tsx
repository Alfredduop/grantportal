import React, { useState, useEffect } from 'react';
import { GrantApplicationForm } from "./components/GrantApplicationForm";
import { SubscriptionTiers } from "./components/SubscriptionTiers";
import { GrantOpportunities } from "./components/GrantOpportunities";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { MetaTags } from "./components/MetaTags";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { CheckCircle, Database, CreditCard, ArrowRight } from "lucide-react";

type AppState = 'form' | 'tiers' | 'opportunities';

interface SubmittedApplication {
  reference_id: string;
  created_at: string;
  email: string;
  first_name: string;
  last_name: string;
}

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>('form');
  const [submittedApplication, setSubmittedApplication] = useState<SubmittedApplication | null>(null);
  const [isSubdomain, setIsSubdomain] = useState(false);

  // Detect if we're on the subdomain
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      setIsSubdomain(hostname === 'apply.grantportal.io');
      
      // If we're NOT on the subdomain, redirect to subdomain
      // This handles cases where someone accesses the React app from the main domain
      if (hostname === 'grantportal.io' && window.location.pathname.startsWith('/apply')) {
        window.location.href = `https://apply.grantportal.io${window.location.pathname.replace('/apply', '')}${window.location.search}`;
      }
    }
  }, []);

  const handleApplicationSubmitted = (application: SubmittedApplication) => {
    setSubmittedApplication(application);
    setCurrentState('tiers');
  };

  const handleTierSelected = () => {
    setCurrentState('opportunities');
  };

  const handleUpgradeClick = () => {
    setCurrentState('tiers');
  };

  const handleBackToForm = () => {
    setCurrentState('form');
    setSubmittedApplication(null);
  };

  // Get the correct home URL based on current domain
  const getHomeUrl = () => {
    return isSubdomain ? 'https://grantportal.io' : '/';
  };

  // Meta tags based on current state and domain
  const getMetaTags = () => {
    const baseUrl = isSubdomain ? 'https://apply.grantportal.io' : 'https://grantportal.io';
    
    switch (currentState) {
      case 'tiers':
        return {
          title: "Choose Your Access Level | Grant Portal Australia",
          description: "Select from our STARTER or ESTABLISHED subscription tiers to access premium grant opportunities, expert guidance, and ongoing support.",
          canonicalUrl: `${baseUrl}?section=tiers`,
        };
      case 'opportunities':
        return {
          title: "Grant Opportunities Database | Grant Portal Australia",
          description: "Explore active grant opportunities across Australia. Access detailed information, eligibility criteria, and application links for hundreds of grants.",
          canonicalUrl: `${baseUrl}?section=opportunities`,
        };
      default:
        return {
          title: "Grant Application Portal | Grant Portal Australia",
          description: "Submit your grant application through our streamlined 5-step portal. Complete your application and access premium grant opportunities.",
          canonicalUrl: baseUrl,
        };
    }
  };

  // Don't render anything until we've determined the domain context
  if (typeof window !== 'undefined' && !isSubdomain && window.location.hostname !== 'localhost') {
    // If we're on the main domain but not localhost, don't render the React app
    // This prevents conflicts with the main Framer site
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Redirecting to Application Portal...</h1>
          <p className="text-muted-foreground">
            Please visit <a href="https://apply.grantportal.io" className="text-orange-600 hover:text-orange-700">apply.grantportal.io</a> to access the grant application portal.
          </p>
        </div>
      </div>
    );
  }

  if (currentState === 'form') {
    return (
      <>
        <MetaTags {...getMetaTags()} />
        <div className="min-h-screen bg-background flex flex-col">
          <Header 
            isSubdomain={isSubdomain}
            homeUrl={getHomeUrl()}
          />
          <main className="flex-1">
            <GrantApplicationForm onApplicationSubmitted={handleApplicationSubmitted} />
          </main>
          <Footer 
            isSubdomain={isSubdomain}
            homeUrl={getHomeUrl()}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <MetaTags {...getMetaTags()} />
      <div className="min-h-screen bg-background flex flex-col">
        <Header 
          showBackButton 
          onBackClick={handleBackToForm}
          isSubdomain={isSubdomain}
          homeUrl={getHomeUrl()}
        />
        
        <main className="flex-1">
          <div className="max-w-6xl mx-auto p-6">
            {/* Header Section */}
            <div className="text-center mb-8">
              {submittedApplication && currentState === 'tiers' && (
                <div className="mb-6">
                  <div className="text-sm text-muted-foreground mb-2">
                    Application Reference: {submittedApplication.reference_id}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Welcome back, {submittedApplication.first_name} {submittedApplication.last_name}
                  </div>
                </div>
              )}

              {currentState === 'tiers' && (
                <>
                  <h1 className="text-4xl mb-4">Choose Your Access Level</h1>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    Unlock premium grant opportunities with our comprehensive subscription plans. 
                    Get expert guidance, exclusive access, and ongoing support to secure funding for your organisation.
                  </p>
                </>
              )}

              {currentState === 'opportunities' && (
                <>
                  <h1 className="text-4xl mb-4">Grant Opportunities Database</h1>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    Explore active grants and funding opportunities across Australia. 
                    Find the perfect match for your organisation's needs and goals.
                  </p>
                </>
              )}
            </div>

            {/* Success Message for Application */}
            {submittedApplication && currentState === 'tiers' && (
              <Card className="mb-8 border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg text-green-800 mb-1">Application Submitted Successfully!</h3>
                      <p className="text-green-700">
                        Your grant application has been submitted with reference ID: <span className="font-mono font-medium">{submittedApplication.reference_id}</span>
                      </p>
                      <p className="text-sm text-green-600 mt-2">
                        Now choose your access level to explore premium grant opportunities and get expert support for your funding journey.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Content based on current state */}
            {currentState === 'tiers' && (
              <div className="space-y-12">
                <SubscriptionTiers 
                  userEmail={submittedApplication?.email}
                  onTierSelected={handleTierSelected}
                />
                
                {/* Alternative CTA */}
                <div className="text-center bg-gray-50 rounded-lg p-8">
                  <h3 className="text-xl mb-3">Want to explore before subscribing?</h3>
                  <p className="text-muted-foreground mb-4">
                    Browse our limited grant preview to see what's available
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={() => setCurrentState('opportunities')}
                    className="inline-flex items-center gap-2"
                  >
                    <Database className="w-4 h-4" />
                    Browse Grants (Free Preview)
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {currentState === 'opportunities' && (
              <div className="space-y-8">
                <Tabs defaultValue="grants" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
                    <TabsTrigger value="grants">Grant Opportunities</TabsTrigger>
                    <TabsTrigger value="subscription">Subscription</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="grants" className="space-y-6">
                    <GrantOpportunities 
                      userEmail={submittedApplication?.email}
                      onUpgradeClick={handleUpgradeClick}
                    />
                  </TabsContent>
                  
                  <TabsContent value="subscription" className="space-y-6">
                    <div className="text-center mb-6">
                      <h2 className="text-3xl mb-3">Manage Your Subscription</h2>
                      <p className="text-muted-foreground max-w-2xl mx-auto">
                        Upgrade your plan to access our full grant database, get personalised alerts, 
                        and receive expert support from our grant writing specialists.
                      </p>
                    </div>
                    
                    <SubscriptionTiers 
                      userEmail={submittedApplication?.email}
                      onTierSelected={() => {}}
                    />
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </main>
        
        <Footer 
          isSubdomain={isSubdomain}
          homeUrl={getHomeUrl()}
        />
      </div>
    </>
  );
}