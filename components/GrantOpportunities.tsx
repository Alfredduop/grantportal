import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Search, Calendar, DollarSign, ExternalLink, Lock, Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { getGrantOpportunities, searchGrantOpportunities, getGrantCategories, type NotionGrantOpportunity } from '../lib/notion';
import { hasSubscriptionAccess } from '../lib/supabase';

interface GrantOpportunitiesProps {
  userEmail?: string;
  onUpgradeClick?: () => void;
}

export function GrantOpportunities({ userEmail, onUpgradeClick }: GrantOpportunitiesProps) {
  const [grants, setGrants] = useState<NotionGrantOpportunity[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    checkAccessAndLoadData();
  }, [userEmail]);

  const checkAccessAndLoadData = async () => {
    setIsLoading(true);
    
    try {
      // Check if user has premium access
      const accessLevel = userEmail ? await hasSubscriptionAccess(userEmail) : false;
      setHasAccess(accessLevel);

      // Load grants and categories based on access level
      const [grantsData, categoriesData] = await Promise.all([
        getGrantOpportunities(accessLevel),
        getGrantCategories(accessLevel)
      ]);

      setGrants(grantsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading grant data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    
    if (query.trim() === '') {
      checkAccessAndLoadData();
      return;
    }

    try {
      const searchResults = await searchGrantOpportunities(query, hasAccess);
      setGrants(searchResults);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const filterByCategory = (category: string) => {
    setSelectedCategory(category);
    
    if (category === 'all') {
      checkAccessAndLoadData();
      return;
    }

    const filtered = grants.filter(grant => 
      grant.category.toLowerCase() === category.toLowerCase()
    );
    setGrants(filtered);
  };

  const formatDate = (dateString: string) => {
    if (dateString === 'Premium Access Required' || dateString === 'Not specified') {
      return dateString;
    }
    
    try {
      return new Date(dateString).toLocaleDateString('en-AU', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <Card key={i}>
              <CardHeader>
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-muted rounded"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Access Level Alert */}
      {!hasAccess && (
        <Alert>
          <Lock className="h-4 w-4" />
          <AlertDescription className="flex items-centre justify-between">
            <span>You're viewing limited grant opportunities. Upgrade to access our full grant portal and database.</span>
            <Button size="sm" onClick={onUpgradeClick}>
              Upgrade Now
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search grants by title, category, or description..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={selectedCategory} onValueChange={filterByCategory}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(category => (
              <SelectItem key={category} value={category.toLowerCase()}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Grant Opportunities List */}
      <div className="space-y-4">
        {grants.length === 0 ? (
          <Card>
            <CardContent className="text-centre py-8">
              <p className="text-muted-foreground">No grant opportunities found.</p>
              {searchQuery && (
                <Button 
                  variant="outline" 
                  onClick={() => handleSearch('')}
                  className="mt-2"
                >
                  Clear Search
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          grants.map((grant) => (
            <Card key={grant.id} className={`${!hasAccess && grant.status === 'Limited Preview' ? 'opacity-75' : ''}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-centre gap-2">
                      {grant.title}
                      {!hasAccess && grant.status === 'Limited Preview' && (
                        <Lock className="w-4 h-4 text-muted-foreground" />
                      )}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {grant.description}
                    </CardDescription>
                  </div>
                  <Badge variant={grant.status === 'Active' ? 'default' : 'secondary'}>
                    {grant.category}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-centre gap-2">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">
                      <strong>Amount:</strong> {grant.amount}
                    </span>
                  </div>
                  
                  <div className="flex items-centre gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">
                      <strong>Deadline:</strong> {formatDate(grant.deadline)}
                    </span>
                  </div>
                </div>

                {hasAccess && grant.eligibility && (
                  <div>
                    <h4 className="text-sm font-medium mb-1">Eligibility:</h4>
                    <p className="text-sm text-muted-foreground">{grant.eligibility}</p>
                  </div>
                )}

                {hasAccess && grant.requirements && grant.requirements.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium mb-2">Requirements:</h4>
                    <div className="flex flex-wrap gap-1">
                      {grant.requirements.map((req, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {req}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-centre pt-2">
                  {hasAccess && grant.applicationLink ? (
                    <Button size="sm" asChild>
                      <a href={grant.applicationLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Apply Now
                      </a>
                    </Button>
                  ) : !hasAccess ? (
                    <Button size="sm" variant="outline" onClick={onUpgradeClick}>
                      <Lock className="w-4 h-4 mr-2" />
                      Upgrade to Apply
                    </Button>
                  ) : (
                    <span className="text-sm text-muted-foreground">Application link not available</span>
                  )}

                  {hasAccess && grant.contact && (
                    <a 
                      href={`mailto:${grant.contact}`}
                      className="text-sm text-primary hover:underline"
                    >
                      Contact: {grant.contact}
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Upgrade CTA for free tier users */}
      {!hasAccess && grants.length > 0 && (
        <Card className="border-primary">
          <CardContent className="text-centre py-6">
            <h3 className="text-lg mb-2">Ready to access the full grant database?</h3>
            <p className="text-muted-foreground mb-4">
              Get unlimited access to 200+ active grants, grant strategy sessions, and ongoing support.
            </p>
            <Button 
              onClick={onUpgradeClick} 
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white"
            >
              Get Access
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}