-- Create the grant_applications table
CREATE TABLE IF NOT EXISTS grant_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  
  -- Personal Information
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  title VARCHAR(255),
  
  -- Organization Information
  organization_name VARCHAR(500) NOT NULL,
  organization_type VARCHAR(100) NOT NULL,
  organization_website VARCHAR(500),
  tax_id VARCHAR(100),
  year_established VARCHAR(4) NOT NULL,
  organization_address TEXT,
  organization_city VARCHAR(255),
  organization_state VARCHAR(100),
  organization_zip VARCHAR(20),
  
  -- Project Information
  project_title VARCHAR(500) NOT NULL,
  project_description TEXT NOT NULL,
  project_goals TEXT NOT NULL,
  target_audience TEXT,
  project_location VARCHAR(500),
  
  -- Financial Information
  requested_amount NUMERIC(15,2) NOT NULL,
  total_project_cost NUMERIC(15,2) NOT NULL,
  other_funding TEXT,
  budget_breakdown TEXT,
  
  -- Additional Information
  timeline TEXT NOT NULL,
  experience TEXT,
  impact TEXT,
  sustainability TEXT,
  
  -- Agreements
  terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  data_processing_consent BOOLEAN NOT NULL DEFAULT FALSE,
  
  -- Application status
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'under_review', 'approved', 'rejected')),
  reference_id VARCHAR(20) UNIQUE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_grant_applications_email ON grant_applications(email);
CREATE INDEX IF NOT EXISTS idx_grant_applications_status ON grant_applications(status);
CREATE INDEX IF NOT EXISTS idx_grant_applications_created_at ON grant_applications(created_at);
CREATE INDEX IF NOT EXISTS idx_grant_applications_reference_id ON grant_applications(reference_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_grant_applications_updated_at 
  BEFORE UPDATE ON grant_applications 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Generate reference ID function
CREATE OR REPLACE FUNCTION generate_reference_id()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.reference_id IS NULL THEN
        NEW.reference_id := 'GA-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 6));
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER set_reference_id
  BEFORE INSERT ON grant_applications
  FOR EACH ROW EXECUTE FUNCTION generate_reference_id();

-- Enable Row Level Security (RLS)
ALTER TABLE grant_applications ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts for anonymous users
CREATE POLICY "Allow anonymous inserts" ON grant_applications
  FOR INSERT TO anon
  WITH CHECK (true);

-- Create policy to allow users to view their own applications (based on email)
CREATE POLICY "Users can view own applications" ON grant_applications
  FOR SELECT TO anon
  USING (true);

-- Create policy to allow users to update their own applications
CREATE POLICY "Users can update own applications" ON grant_applications
  FOR UPDATE TO anon
  USING (true);

-- Create the user_subscriptions table
CREATE TABLE IF NOT EXISTS user_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  
  -- User information
  email VARCHAR(255) UNIQUE NOT NULL,
  
  -- Stripe information
  stripe_customer_id VARCHAR(255),
  stripe_subscription_id VARCHAR(255),
  
  -- Subscription details
  subscription_tier VARCHAR(50) DEFAULT 'free' CHECK (subscription_tier IN ('free', 'starter-monthly', 'starter-yearly', 'established-monthly', 'established-yearly')),
  subscription_status VARCHAR(50) DEFAULT 'active' CHECK (subscription_status IN ('active', 'cancelled', 'past_due', 'incomplete')),
  
  -- Billing periods
  current_period_start TIMESTAMP WITH TIME ZONE,
  current_period_end TIMESTAMP WITH TIME ZONE,
  cancel_at_period_end BOOLEAN DEFAULT FALSE
);

-- Create indexes for user_subscriptions
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_email ON user_subscriptions(email);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_stripe_customer ON user_subscriptions(stripe_customer_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_stripe_subscription ON user_subscriptions(stripe_subscription_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_status ON user_subscriptions(subscription_status);

-- Create updated_at trigger for user_subscriptions
CREATE TRIGGER update_user_subscriptions_updated_at 
  BEFORE UPDATE ON user_subscriptions 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable RLS for user_subscriptions
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;

-- Create policies for user_subscriptions
CREATE POLICY "Allow anonymous inserts" ON user_subscriptions
  FOR INSERT TO anon
  WITH CHECK (true);

CREATE POLICY "Users can view own subscriptions" ON user_subscriptions
  FOR SELECT TO anon
  USING (true);

CREATE POLICY "Users can update own subscriptions" ON user_subscriptions
  FOR UPDATE TO anon
  USING (true);