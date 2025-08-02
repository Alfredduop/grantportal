import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Progress } from "./ui/progress";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { CheckCircle, FileText, User, Building, DollarSign, Target, Loader2, AlertTriangle, Save } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { saveGrantApplication, updateGrantApplication, type GrantApplication } from "../lib/supabase";

interface FormData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  title: string;
  
  // Organisation Information
  organisationName: string;
  organisationType: string;
  organisationWebsite: string;
  taxId: string;
  yearEstablished: string;
  organisationAddress: string;
  organisationCity: string;
  organisationState: string;
  organisationZip: string;
  
  // Project Information
  projectTitle: string;
  projectDescription: string;
  projectGoals: string;
  targetAudience: string;
  projectLocation: string;
  
  // Financial Information
  requestedAmount: string;
  totalProjectCost: string;
  otherFunding: string;
  budgetBreakdown: string;
  
  // Additional Information
  timeline: string;
  experience: string;
  impact: string;
  sustainability: string;
  
  // Agreements
  termsAccepted: boolean;
  dataProcessingConsent: boolean;
}

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  title: "",
  organisationName: "",
  organisationType: "",
  organisationWebsite: "",
  taxId: "",
  yearEstablished: "",
  organisationAddress: "",
  organisationCity: "",
  organisationState: "",
  organisationZip: "",
  projectTitle: "",
  projectDescription: "",
  projectGoals: "",
  targetAudience: "",
  projectLocation: "",
  requestedAmount: "",
  totalProjectCost: "",
  otherFunding: "",
  budgetBreakdown: "",
  timeline: "",
  experience: "",
  impact: "",
  sustainability: "",
  termsAccepted: false,
  dataProcessingConsent: false,
};

const steps = [
  {
    id: 1,
    title: "Personal Information",
    description: "Tell us about yourself",
    icon: User,
  },
  {
    id: 2,
    title: "Organisation Details", 
    description: "Information about your organisation",
    icon: Building,
  },
  {
    id: 3,
    title: "Project Overview",
    description: "Describe your project",
    icon: Target,
  },
  {
    id: 4,
    title: "Financial Details",
    description: "Budget and funding information",
    icon: DollarSign,
  },
  {
    id: 5,
    title: "Additional Information",
    description: "Final details and timeline",
    icon: FileText,
  },
];

interface GrantApplicationFormProps {
  onApplicationSubmitted?: (application: any) => void;
}

export function GrantApplicationForm({ onApplicationSubmitted }: GrantApplicationFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [submittedApplication, setSubmittedApplication] = useState<GrantApplication | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Auto-save functionality
  useEffect(() => {
    const savedData = localStorage.getItem('grant-application-draft');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(parsed);
        toast("Draft restored from previous session", {
          description: "Your previous progress has been restored.",
        });
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Save to localStorage whenever form data changes
  useEffect(() => {
    if (Object.values(formData).some(value => value !== '' && value !== false)) {
      localStorage.setItem('grant-application-draft', JSON.stringify(formData));
    }
  }, [formData]);

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
    // Clear submit error when user makes changes
    if (submitError) {
      setSubmitError(null);
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<FormData> = {};

    switch (step) {
      case 1:
        if (!formData.firstName) newErrors.firstName = "First name is required";
        if (!formData.lastName) newErrors.lastName = "Last name is required";
        if (!formData.email) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email address";
        if (!formData.phone) newErrors.phone = "Phone number is required";
        break;
      case 2:
        if (!formData.organisationName) newErrors.organisationName = "Organisation name is required";
        if (!formData.organisationType) newErrors.organisationType = "Organisation type is required";
        if (!formData.yearEstablished) newErrors.yearEstablished = "Year established is required";
        else if (!/^\d{4}$/.test(formData.yearEstablished)) newErrors.yearEstablished = "Please enter a valid 4-digit year";
        break;
      case 3:
        if (!formData.projectTitle) newErrors.projectTitle = "Project title is required";
        if (!formData.projectDescription) newErrors.projectDescription = "Project description is required";
        else if (formData.projectDescription.length < 50) newErrors.projectDescription = "Please provide a more detailed description (at least 50 characters)";
        if (!formData.projectGoals) newErrors.projectGoals = "Project goals are required";
        break;
      case 4:
        if (!formData.requestedAmount) newErrors.requestedAmount = "Requested amount is required";
        else if (isNaN(Number(formData.requestedAmount)) || Number(formData.requestedAmount) <= 0) newErrors.requestedAmount = "Please enter a valid amount";
        if (!formData.totalProjectCost) newErrors.totalProjectCost = "Total project cost is required";
        else if (isNaN(Number(formData.totalProjectCost)) || Number(formData.totalProjectCost) <= 0) newErrors.totalProjectCost = "Please enter a valid amount";
        break;
      case 5:
        if (!formData.timeline) newErrors.timeline = "Timeline is required";
        if (!formData.termsAccepted) newErrors.termsAccepted = "You must accept the terms and conditions";
        if (!formData.dataProcessingConsent) newErrors.dataProcessingConsent = "Data processing consent is required";
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const saveDraft = async () => {
    setIsSaving(true);
    try {
      const applicationData: Omit<GrantApplication, 'id' | 'created_at'> = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        title: formData.title,
        organization_name: formData.organisationName,
        organization_type: formData.organisationType,
        organization_website: formData.organisationWebsite,
        tax_id: formData.taxId,
        year_established: formData.yearEstablished,
        organization_address: formData.organisationAddress,
        organization_city: formData.organisationCity,
        organization_state: formData.organisationState,
        organization_zip: formData.organisationZip,
        project_title: formData.projectTitle,
        project_description: formData.projectDescription,
        project_goals: formData.projectGoals,
        target_audience: formData.targetAudience,
        project_location: formData.projectLocation,
        requested_amount: Number(formData.requestedAmount) || 0,
        total_project_cost: Number(formData.totalProjectCost) || 0,
        other_funding: formData.otherFunding,
        budget_breakdown: formData.budgetBreakdown,
        timeline: formData.timeline,
        experience: formData.experience,
        impact: formData.impact,
        sustainability: formData.sustainability,
        terms_accepted: formData.termsAccepted,
        data_processing_consent: formData.dataProcessingConsent,
        status: 'draft'
      };

      await saveGrantApplication(applicationData);
      toast("Draft saved successfully!", {
        description: "Your progress has been saved to the database.",
      });
    } catch (error) {
      console.error('Error saving draft:', error);
      toast("Failed to save draft", {
        description: "There was an error saving your progress. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) {
      return;
    }

    setIsLoading(true);
    setSubmitError(null);

    try {
      const applicationData: Omit<GrantApplication, 'id' | 'created_at'> = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        title: formData.title,
        organization_name: formData.organisationName,
        organization_type: formData.organisationType,
        organization_website: formData.organisationWebsite,
        tax_id: formData.taxId,
        year_established: formData.yearEstablished,
        organization_address: formData.organisationAddress,
        organization_city: formData.organisationCity,
        organization_state: formData.organisationState,
        organization_zip: formData.organisationZip,
        project_title: formData.projectTitle,
        project_description: formData.projectDescription,
        project_goals: formData.projectGoals,
        target_audience: formData.targetAudience,
        project_location: formData.projectLocation,
        requested_amount: Number(formData.requestedAmount),
        total_project_cost: Number(formData.totalProjectCost),
        other_funding: formData.otherFunding,
        budget_breakdown: formData.budgetBreakdown,
        timeline: formData.timeline,
        experience: formData.experience,
        impact: formData.impact,
        sustainability: formData.sustainability,
        terms_accepted: formData.termsAccepted,
        data_processing_consent: formData.dataProcessingConsent,
        status: 'submitted'
      };

      const result = await saveGrantApplication(applicationData);
      setSubmittedApplication(result);
      setIsSubmitted(true);
      
      // Clear the draft from localStorage
      localStorage.removeItem('grant-application-draft');
      
      toast("Application submitted successfully!", {
        description: `Your application has been submitted with reference ID: ${result.reference_id}`,
      });

      // Call the callback with application data
      if (onApplicationSubmitted) {
        onApplicationSubmitted({
          reference_id: result.reference_id,
          created_at: result.created_at,
          email: formData.email,
          first_name: formData.firstName,
          last_name: formData.lastName,
        });
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      setSubmitError('There was an error submitting your application. Please try again.');
      toast("Submission failed", {
        description: "There was an error submitting your application. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const progress = (currentStep / steps.length) * 100;

  if (isSubmitted && submittedApplication) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-centre p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-8 pb-6">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-centre mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl mb-2">Application Submitted!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for your grant application. We'll review your submission and get back to you within 5-7 business days.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Reference ID: <span className="font-mono">{submittedApplication.reference_id}</span></p>
              <p>Submitted: {new Date(submittedApplication.created_at!).toLocaleDateString('en-AU')}</p>
            </div>
            <Button 
              className="mt-6" 
              onClick={() => window.location.reload()}
              variant="outline"
            >
              Submit Another Application
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="text-centre mb-8">
          <h1 className="text-3xl mb-2">Grant Application Portal</h1>
          <p className="text-muted-foreground">
            Complete your application in {steps.length} simple steps
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-centre mb-4">
            <span className="text-sm">Step {currentStep} of {steps.length}</span>
            <div className="flex items-centre gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={saveDraft}
                disabled={isSaving}
                className="flex items-centre gap-1"
              >
                {isSaving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                Save Draft
              </Button>
              <span className="text-sm">{Math.round(progress)}% Complete</span>
            </div>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        {/* Error Alert */}
        {submitError && (
          <Alert className="mb-6" variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{submitError}</AlertDescription>
          </Alert>
        )}

        {/* Step Navigation */}
        <div className="flex justify-between mb-8 overflow-x-auto">
          {steps.map((step) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            
            return (
              <div key={step.id} className="flex flex-col items-centre min-w-0 flex-1">
                <div className={`w-10 h-10 rounded-full flex items-centre justify-centre mb-2 ${
                  isCompleted ? 'bg-primary text-primary-foreground' :
                  isCurrent ? 'bg-primary text-primary-foreground' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <div className="text-centre">
                  <p className="text-sm truncate">{step.title}</p>
                  <p className="text-xs text-muted-foreground hidden sm:block">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Form Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-centre gap-2">
              {React.createElement(steps[currentStep - 1].icon, { className: "w-5 h-5" })}
              {steps[currentStep - 1].title}
            </CardTitle>
            <CardDescription>{steps[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => updateFormData('firstName', e.target.value)}
                    className={errors.firstName ? 'border-destructive' : ''}
                  />
                  {errors.firstName && <p className="text-destructive text-sm mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => updateFormData('lastName', e.target.value)}
                    className={errors.lastName ? 'border-destructive' : ''}
                  />
                  {errors.lastName && <p className="text-destructive text-sm mt-1">{errors.lastName}</p>}
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    className={errors.email ? 'border-destructive' : ''}
                  />
                  {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                    className={errors.phone ? 'border-destructive' : ''}
                  />
                  {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="title">Job Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => updateFormData('title', e.target.value)}
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="organisationName">Organisation Name *</Label>
                  <Input
                    id="organisationName"
                    value={formData.organisationName}
                    onChange={(e) => updateFormData('organisationName', e.target.value)}
                    className={errors.organisationName ? 'border-destructive' : ''}
                  />
                  {errors.organisationName && <p className="text-destructive text-sm mt-1">{errors.organisationName}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="organisationType">Organisation Type *</Label>
                    <Select value={formData.organisationType} onValueChange={(value) => updateFormData('organisationType', value)}>
                      <SelectTrigger className={errors.organisationType ? 'border-destructive' : ''}>
                        <SelectValue placeholder="Select organisation type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nonprofit">Non-Profit</SelectItem>
                        <SelectItem value="forprofit">For-Profit</SelectItem>
                        <SelectItem value="educational">Educational Institution</SelectItem>
                        <SelectItem value="government">Government Agency</SelectItem>
                        <SelectItem value="individual">Individual</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.organisationType && <p className="text-destructive text-sm mt-1">{errors.organisationType}</p>}
                  </div>
                  <div>
                    <Label htmlFor="yearEstablished">Year Established *</Label>
                    <Input
                      id="yearEstablished"
                      type="number"
                      value={formData.yearEstablished}
                      onChange={(e) => updateFormData('yearEstablished', e.target.value)}
                      className={errors.yearEstablished ? 'border-destructive' : ''}
                      placeholder="YYYY"
                    />
                    {errors.yearEstablished && <p className="text-destructive text-sm mt-1">{errors.yearEstablished}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="organisationWebsite">Website</Label>
                    <Input
                      id="organisationWebsite"
                      type="url"
                      value={formData.organisationWebsite}
                      onChange={(e) => updateFormData('organisationWebsite', e.target.value)}
                      placeholder="https://"
                    />
                  </div>
                  <div>
                    <Label htmlFor="taxId">Tax File Number / ABN</Label>
                    <Input
                      id="taxId"
                      value={formData.taxId}
                      onChange={(e) => updateFormData('taxId', e.target.value)}
                      placeholder="Australian Business Number"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="organisationAddress">Address</Label>
                  <Input
                    id="organisationAddress"
                    value={formData.organisationAddress}
                    onChange={(e) => updateFormData('organisationAddress', e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="organisationCity">City</Label>
                    <Input
                      id="organisationCity"
                      value={formData.organisationCity}
                      onChange={(e) => updateFormData('organisationCity', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="organisationState">State</Label>
                    <Input
                      id="organisationState"
                      value={formData.organisationState}
                      onChange={(e) => updateFormData('organisationState', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="organisationZip">Postcode</Label>
                    <Input
                      id="organisationZip"
                      value={formData.organisationZip}
                      onChange={(e) => updateFormData('organisationZip', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="projectTitle">Project Title *</Label>
                  <Input
                    id="projectTitle"
                    value={formData.projectTitle}
                    onChange={(e) => updateFormData('projectTitle', e.target.value)}
                    className={errors.projectTitle ? 'border-destructive' : ''}
                  />
                  {errors.projectTitle && <p className="text-destructive text-sm mt-1">{errors.projectTitle}</p>}
                </div>
                <div>
                  <Label htmlFor="projectDescription">Project Description *</Label>
                  <Textarea
                    id="projectDescription"
                    value={formData.projectDescription}
                    onChange={(e) => updateFormData('projectDescription', e.target.value)}
                    className={errors.projectDescription ? 'border-destructive' : ''}
                    rows={4}
                    placeholder="Please provide a detailed description of your project (minimum 50 characters)..."
                  />
                  <div className="flex justify-between items-centre mt-1">
                    {errors.projectDescription && <p className="text-destructive text-sm">{errors.projectDescription}</p>}
                    <p className="text-xs text-muted-foreground ml-auto">{formData.projectDescription.length} characters</p>
                  </div>
                </div>
                <div>
                  <Label htmlFor="projectGoals">Project Goals & Objectives *</Label>
                  <Textarea
                    id="projectGoals"
                    value={formData.projectGoals}
                    onChange={(e) => updateFormData('projectGoals', e.target.value)}
                    className={errors.projectGoals ? 'border-destructive' : ''}
                    rows={3}
                    placeholder="What do you hope to achieve with this project?"
                  />
                  {errors.projectGoals && <p className="text-destructive text-sm mt-1">{errors.projectGoals}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="targetAudience">Target Audience</Label>
                    <Input
                      id="targetAudience"
                      value={formData.targetAudience}
                      onChange={(e) => updateFormData('targetAudience', e.target.value)}
                      placeholder="Who will benefit from this project?"
                    />
                  </div>
                  <div>
                    <Label htmlFor="projectLocation">Project Location</Label>
                    <Input
                      id="projectLocation"
                      value={formData.projectLocation}
                      onChange={(e) => updateFormData('projectLocation', e.target.value)}
                      placeholder="Where will the project take place?"
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="requestedAmount">Requested Grant Amount *</Label>
                    <Input
                      id="requestedAmount"
                      type="number"
                      value={formData.requestedAmount}
                      onChange={(e) => updateFormData('requestedAmount', e.target.value)}
                      className={errors.requestedAmount ? 'border-destructive' : ''}
                      placeholder="Enter amount in AUD"
                    />
                    {errors.requestedAmount && <p className="text-destructive text-sm mt-1">{errors.requestedAmount}</p>}
                  </div>
                  <div>
                    <Label htmlFor="totalProjectCost">Total Project Cost *</Label>
                    <Input
                      id="totalProjectCost"
                      type="number"
                      value={formData.totalProjectCost}
                      onChange={(e) => updateFormData('totalProjectCost', e.target.value)}
                      className={errors.totalProjectCost ? 'border-destructive' : ''}
                      placeholder="Enter total cost in AUD"
                    />
                    {errors.totalProjectCost && <p className="text-destructive text-sm mt-1">{errors.totalProjectCost}</p>}
                  </div>
                </div>
                <div>
                  <Label htmlFor="otherFunding">Other Funding Sources</Label>
                  <Textarea
                    id="otherFunding"
                    value={formData.otherFunding}
                    onChange={(e) => updateFormData('otherFunding', e.target.value)}
                    rows={2}
                    placeholder="List any other funding sources for this project..."
                  />
                </div>
                <div>
                  <Label htmlFor="budgetBreakdown">Budget Breakdown</Label>
                  <Textarea
                    id="budgetBreakdown"
                    value={formData.budgetBreakdown}
                    onChange={(e) => updateFormData('budgetBreakdown', e.target.value)}
                    rows={4}
                    placeholder="Please provide a detailed breakdown of how the grant funds will be utilised..."
                  />
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="timeline">Project Timeline *</Label>
                  <Textarea
                    id="timeline"
                    value={formData.timeline}
                    onChange={(e) => updateFormData('timeline', e.target.value)}
                    className={errors.timeline ? 'border-destructive' : ''}
                    rows={3}
                    placeholder="Please outline the timeline for your project..."
                  />
                  {errors.timeline && <p className="text-destructive text-sm mt-1">{errors.timeline}</p>}
                </div>
                <div>
                  <Label htmlFor="experience">Relevant Experience</Label>
                  <Textarea
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => updateFormData('experience', e.target.value)}
                    rows={3}
                    placeholder="Describe your relevant experience and qualifications..."
                  />
                </div>
                <div>
                  <Label htmlFor="impact">Expected Impact</Label>
                  <Textarea
                    id="impact"
                    value={formData.impact}
                    onChange={(e) => updateFormData('impact', e.target.value)}
                    rows={3}
                    placeholder="What impact do you expect this project to have?"
                  />
                </div>
                <div>
                  <Label htmlFor="sustainability">Sustainability Plan</Label>
                  <Textarea
                    id="sustainability"
                    value={formData.sustainability}
                    onChange={(e) => updateFormData('sustainability', e.target.value)}
                    rows={3}
                    placeholder="How will you sustain the project after the grant period?"
                  />
                </div>
                
                <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="termsAccepted"
                      checked={formData.termsAccepted}
                      onCheckedChange={(checked) => updateFormData('termsAccepted', !!checked)}
                    />
                    <div className="space-y-1">
                      <Label htmlFor="termsAccepted" className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        I accept the terms and conditions *
                      </Label>
                      {errors.termsAccepted && <p className="text-destructive text-sm">{errors.termsAccepted}</p>}
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="dataProcessingConsent"
                      checked={formData.dataProcessingConsent}
                      onCheckedChange={(checked) => updateFormData('dataProcessingConsent', !!checked)}
                    />
                    <div className="space-y-1">
                      <Label htmlFor="dataProcessingConsent" className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        I consent to the processing of my personal data *
                      </Label>
                      {errors.dataProcessingConsent && <p className="text-destructive text-sm">{errors.dataProcessingConsent}</p>}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          
          {currentStep === steps.length ? (
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </Button>
          ) : (
            <Button onClick={nextStep}>
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}