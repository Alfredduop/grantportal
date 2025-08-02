import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://agfibcdcrzvuqkaapjws.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFnZmliY2Rjcnp2dXFrYWFwandzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwOTEzMDgsImV4cCI6MjA2OTY2NzMwOH0.OfPJL92uRbXjzKUq2sbpIRLCAIYAFSjLz69WOouJDTo'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types for the grant applications
export interface GrantApplication {
  id?: string
  created_at?: string
  
  // Personal Information
  first_name: string
  last_name: string
  email: string
  phone: string
  title?: string
  
  // Organization Information
  organization_name: string
  organization_type: string
  organization_website?: string
  tax_id?: string
  year_established: string
  organization_address?: string
  organization_city?: string
  organization_state?: string
  organization_zip?: string
  
  // Project Information
  project_title: string
  project_description: string
  project_goals: string
  target_audience?: string
  project_location?: string
  
  // Financial Information
  requested_amount: number
  total_project_cost: number
  other_funding?: string
  budget_breakdown?: string
  
  // Additional Information
  timeline: string
  experience?: string
  impact?: string
  sustainability?: string
  
  // Agreements
  terms_accepted: boolean
  data_processing_consent: boolean
  
  // Application status
  status?: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected'
  reference_id?: string
}

// User subscription information
export interface UserSubscription {
  id?: string
  created_at?: string
  email: string
  stripe_customer_id?: string
  subscription_tier: 'free' | 'starter-monthly' | 'starter-yearly' | 'established-monthly' | 'established-yearly'
  subscription_status: 'active' | 'cancelled' | 'past_due' | 'incomplete'
  stripe_subscription_id?: string
  current_period_start?: string
  current_period_end?: string
  cancel_at_period_end?: boolean
}

// Function to save grant application
export async function saveGrantApplication(data: Omit<GrantApplication, 'id' | 'created_at'>) {
  try {
    const { data: result, error } = await supabase
      .from('grant_applications')
      .insert([data])
      .select()
      .single()

    if (error) {
      console.error('Error saving grant application:', error)
      throw error
    }

    return result
  } catch (error) {
    console.error('Failed to save grant application:', error)
    throw error
  }
}

// Function to update grant application
export async function updateGrantApplication(id: string, data: Partial<GrantApplication>) {
  try {
    const { data: result, error } = await supabase
      .from('grant_applications')
      .update(data)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating grant application:', error)
      throw error
    }

    return result
  } catch (error) {
    console.error('Failed to update grant application:', error)
    throw error
  }
}

// Function to get grant application by ID
export async function getGrantApplication(id: string) {
  try {
    const { data, error } = await supabase
      .from('grant_applications')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching grant application:', error)
      throw error
    }

    return data
  } catch (error) {
    console.error('Failed to fetch grant application:', error)
    throw error
  }
}

// Function to create or update user subscription
export async function upsertUserSubscription(subscription: Omit<UserSubscription, 'id' | 'created_at'>) {
  try {
    const { data: result, error } = await supabase
      .from('user_subscriptions')
      .upsert([subscription], { 
        onConflict: 'email',
        ignoreDuplicates: false 
      })
      .select()
      .single()

    if (error) {
      console.error('Error upserting user subscription:', error)
      throw error
    }

    return result
  } catch (error) {
    console.error('Failed to upsert user subscription:', error)
    throw error
  }
}

// Function to get user subscription by email
export async function getUserSubscription(email: string): Promise<UserSubscription | null> {
  try {
    const { data, error } = await supabase
      .from('user_subscriptions')
      .select('*')
      .eq('email', email)
      .single()

    if (error) {
      // If no subscription found, return null (user is on free tier)
      if (error.code === 'PGRST116') {
        return null
      }
      console.error('Error fetching user subscription:', error)
      throw error
    }

    return data
  } catch (error) {
    console.error('Failed to fetch user subscription:', error)
    return null
  }
}

// Function to check if user has premium access
export async function hasSubscriptionAccess(email: string): Promise<boolean> {
  try {
    const subscription = await getUserSubscription(email)
    
    if (!subscription) {
      return false // Free tier
    }

    return subscription.subscription_status === 'active' && 
           (subscription.subscription_tier.includes('starter') || subscription.subscription_tier.includes('established'))
  } catch (error) {
    console.error('Error checking subscription access:', error)
    return false
  }
}

// Function to update subscription status (for Stripe webhooks)
export async function updateSubscriptionStatus(
  stripeSubscriptionId: string, 
  status: UserSubscription['subscription_status'],
  periodStart?: string,
  periodEnd?: string,
  cancelAtPeriodEnd?: boolean
) {
  try {
    const updateData: Partial<UserSubscription> = {
      subscription_status: status,
    }

    if (periodStart) updateData.current_period_start = periodStart
    if (periodEnd) updateData.current_period_end = periodEnd
    if (typeof cancelAtPeriodEnd === 'boolean') updateData.cancel_at_period_end = cancelAtPeriodEnd

    const { data: result, error } = await supabase
      .from('user_subscriptions')
      .update(updateData)
      .eq('stripe_subscription_id', stripeSubscriptionId)
      .select()
      .single()

    if (error) {
      console.error('Error updating subscription status:', error)
      throw error
    }

    return result
  } catch (error) {
    console.error('Failed to update subscription status:', error)
    throw error
  }
}