# Grant Portal Australia - Application System

A comprehensive grant application portal designed for Australian organisations, featuring a streamlined 5-step application process with premium subscription tiers and integrated grant opportunities database.

## 🚀 Live Application

**Production URL**: [https://apply.grantportal.io](https://apply.grantportal.io)

## ✨ Features

### Grant Application System
- **5-Step Progressive Form**: Streamlined application process with validation
- **Auto-Save Functionality**: Applications automatically saved to prevent data loss  
- **Australian Compliance**: ABN validation, Australian postcodes, AUD currency
- **Reference ID Generation**: Unique tracking for every application
- **Form Validation**: Comprehensive validation with helpful error messages

### Premium Subscription Tiers
- **STARTER Tier**: $197 AUD/year - Essential grant access and support
- **ESTABLISHED Tier**: $497 AUD/year - Premium features and priority support
- **Stripe Integration**: Secure payment processing with Australian billing
- **Yearly Billing**: Cost-effective annual subscriptions

### Grant Opportunities Database
- **Notion Integration**: Dynamic grant database powered by Notion API
- **Tiered Access**: Different grant visibility based on subscription level
- **Real-time Updates**: Automatically updated from Notion database
- **Search & Filter**: Find relevant grants by category and eligibility

### Technical Excellence
- **Supabase Backend**: Secure data storage with JWT authentication
- **Responsive Design**: Optimised for desktop and mobile devices
- **SEO Optimised**: Meta tags, structured data, social sharing
- **Performance Optimised**: Fast loading with global CDN delivery

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Payments**: Stripe (Australian setup)
- **Database**: Notion API integration
- **Hosting**: Vercel (Production)
- **Domain**: Custom subdomain (apply.grantportal.io)

## 📦 Environment Variables

```env
# Supabase Configuration
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe Configuration  
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_key

# Notion Integration
REACT_APP_NOTION_API_KEY=secret_your_notion_key
REACT_APP_NOTION_DATABASE_ID=your_notion_database_id
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm 8+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/grant-portal-australia.git
cd grant-portal-australia

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your actual values

# Start development server
npm run dev
```

### Build for Production

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

## 📋 Database Setup

### Supabase Setup
1. Create a new Supabase project
2. Run the SQL from `lib/database-setup.sql`
3. Configure Row Level Security (RLS)
4. Add your Supabase URL and anon key to environment variables

### Notion Setup
1. Create a Notion integration
2. Set up your grants database
3. Share the database with your integration
4. Add API key and database ID to environment variables

## 🔧 Deployment

### Vercel Deployment (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### Environment Variables in Vercel
Add all environment variables in the Vercel dashboard under Project Settings → Environment Variables.

### Custom Domain Setup
1. Add `apply.grantportal.io` in Vercel dashboard
2. Configure CNAME record: `apply` → `cname.vercel-dns.com`
3. SSL certificate automatically provisioned

## 🏗️ Project Structure

```
├── App.tsx                 # Main application component
├── components/
│   ├── GrantApplicationForm.tsx
│   ├── SubscriptionTiers.tsx
│   ├── GrantOpportunities.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── MetaTags.tsx
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── supabase.ts       # Supabase client
│   ├── stripe.ts         # Stripe configuration
│   ├── notion.ts         # Notion API client
│   └── config.ts         # Application configuration
├── styles/
│   └── globals.css       # Tailwind CSS + design tokens
└── vercel.json           # Vercel deployment configuration
```

## 🔐 Security Features

- **Row Level Security**: Supabase RLS for data protection
- **Environment Variables**: Sensitive data secured
- **HTTPS Only**: SSL/TLS encryption
- **Content Security Policy**: XSS protection
- **Input Validation**: Form validation and sanitisation

## 🌏 Australian Localisation

- **Currency**: Australian Dollars (AUD)
- **Spelling**: Australian English throughout
- **Postal Codes**: Australian postcode validation
- **ABN**: Australian Business Number validation
- **Time Zones**: AEST/AEDT aware date handling

## 📊 Features by Subscription Tier

### STARTER ($197 AUD/year)
- Access to 50+ grant opportunities
- Basic application tracking
- Email support
- Grant alerts

### ESTABLISHED ($497 AUD/year)
- Access to 200+ premium grants
- Priority application review
- Phone + email support
- Custom grant matching
- Expert consultation calls

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

- **Email**: support@grantportal.io
- **Documentation**: [docs.grantportal.io](https://docs.grantportal.io)
- **Status Page**: [status.grantportal.io](https://status.grantportal.io)

## 📄 License

This project is proprietary software. All rights reserved.

---

**Grant Portal Australia** - Connecting Australian organisations with funding opportunities through streamlined applications and expert support.