import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Shield, Car, Home, Heart, Briefcase, Users, CheckCircle, Clock, Phone, FileText, Plus } from 'lucide-react';
import { InsuranceQuoteDialog } from '../dialogs/insurance-quote-dialog';
import { useAlert } from '../ui/notification-system';

const currentPolicies = [
  {
    id: '1',
    type: 'Life Insurance',
    provider: 'FinanceHub Life',
    coverage: 250000,
    premium: 85,
    status: 'Active',
    nextPayment: '2025-02-15',
    icon: Heart,
  },
  {
    id: '2',
    type: 'Auto Insurance',
    provider: 'FinanceHub Auto',
    coverage: 100000,
    premium: 120,
    status: 'Active',
    nextPayment: '2025-01-28',
    icon: Car,
  },
  {
    id: '3',
    type: 'Home Insurance',
    provider: 'FinanceHub Home',
    coverage: 350000,
    premium: 95,
    status: 'Active',
    nextPayment: '2025-02-10',
    icon: Home,
  },
];

const availableProducts = [
  {
    id: '1',
    name: 'Term Life Insurance',
    description: 'Affordable protection for your family',
    coverage: 'Up to $1M',
    startingPrice: 25,
    features: ['No medical exam', '30-day money back', 'Level premiums'],
    icon: Heart,
    popular: false,
  },
  {
    id: '2',
    name: 'Whole Life Insurance',
    description: 'Permanent protection with cash value',
    coverage: 'Up to $2M',
    startingPrice: 150,
    features: ['Cash value growth', 'Dividends', 'Tax advantages'],
    icon: Shield,
    popular: true,
  },
  {
    id: '3',
    name: 'Auto Insurance',
    description: 'Comprehensive coverage for your vehicle',
    coverage: 'Liability & Comprehensive',
    startingPrice: 89,
    features: ['24/7 claims', 'Roadside assistance', 'Rental coverage'],
    icon: Car,
    popular: false,
  },
  {
    id: '4',
    name: 'Homeowners Insurance',
    description: 'Protect your home and belongings',
    coverage: 'Up to $500K',
    startingPrice: 75,
    features: ['Personal property', 'Liability coverage', 'Additional living'],
    icon: Home,
    popular: false,
  },
  {
    id: '5',
    name: 'Disability Insurance',
    description: 'Income protection if you cannot work',
    coverage: 'Up to 60% of income',
    startingPrice: 45,
    features: ['Short & long term', 'Partial benefits', 'Own occupation'],
    icon: Briefcase,
    popular: false,
  },
  {
    id: '6',
    name: 'Health Insurance',
    description: 'Comprehensive medical coverage',
    coverage: 'Individual & Family',
    startingPrice: 180,
    features: ['Preventive care', 'Prescription drugs', 'Mental health'],
    icon: Users,
    popular: true,
  },
];

const recentClaims = [
  {
    id: '1',
    type: 'Auto Insurance',
    claimNumber: 'CL2025-001',
    date: '2024-12-15',
    amount: 2500,
    status: 'Approved',
    description: 'Minor collision repair',
  },
  {
    id: '2',
    type: 'Home Insurance',
    claimNumber: 'CL2024-089',
    date: '2024-11-20',
    amount: 850,
    status: 'Processing',
    description: 'Water damage repair',
  },
];

export function Insurance() {
  const [isQuoteDialogOpen, setIsQuoteDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const { showInfo } = useAlert();
  
  const totalCoverage = currentPolicies.reduce((sum, policy) => sum + policy.coverage, 0);
  const totalPremiums = currentPolicies.reduce((sum, policy) => sum + policy.premium, 0);

  const handleGetQuote = (product?: any) => {
    if (product) {
      setSelectedProduct(product);
    }
    setIsQuoteDialogOpen(true);
  };

  const handleManagePolicy = (policy: any) => {
    showInfo(
      `Managing ${policy.type} Policy`,
      `Provider: ${policy.provider}
Coverage: ${policy.coverage.toLocaleString()}
Premium: $${policy.premium}/month
Next Payment: ${policy.nextPayment}

Management Options:
• Update coverage amount
• Change payment method
• Update beneficiaries
• View policy documents
• Contact agent`
    );
  };

  const handleContactClaims = () => {
    showInfo(
      'Contacting Claims Department',
      `Phone: 1-800-CLAIMS-1
Email: claims@finstack.com
Hours: 24/7 for emergencies

You can also file a claim online through your account portal.`
    );
  };

  const handleClaimsGuide = () => {
    showInfo(
      'Insurance Claims Guide',
      `1. Report the incident immediately
2. Document everything (photos, receipts, etc.)
3. Contact emergency services if needed
4. File your claim within 30 days
5. Work with the adjuster
6. Keep records of all communications

For specific guidance, contact your assigned claims specialist.`
    );
  };

  const handleScheduleConsultation = () => {
    showInfo(
      'Schedule Insurance Consultation',
      `Our experts can help you:
• Review your current coverage
• Identify gaps in protection
• Compare policy options
• Calculate optimal coverage amounts

Available times:
• Phone consultation: Mon-Fri 9AM-6PM
• Video consultation: Available
• In-person: By appointment

Call 1-800-INSURE-1 to schedule`
    );
  };

  const handleFileClaim = (claimType: string) => {
    showInfo(
      `File ${claimType} Claim`,
      `To file your ${claimType.toLowerCase()} claim:

1. Gather required documentation
2. Photos of damage/incident
3. Police report (if applicable)
4. Medical records (if applicable)
5. Contact information of involved parties

You can:
• File online through your account
• Call our 24/7 claims hotline
• Use our mobile app
• Visit any local office

Claims Hotline: 1-800-CLAIMS-1
Online Portal: Available 24/7`
    );
  };

  const handleViewAllClaims = () => {
    showInfo(
      'View All Claims',
      `Your claims history includes:
• Filed claims: 8
• Approved claims: 6
• Pending claims: 1
• Denied claims: 1

Total claim payouts: $12,450
Average processing time: 5 days

Use your online account or mobile app to track claim status, upload documents, and communicate with adjusters.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Insurance</h1>
          <p className="text-muted-foreground">Protect what matters most with comprehensive coverage</p>
        </div>
        <Button onClick={() => handleGetQuote()}>
          <Plus className="w-4 h-4 mr-2" />
          Get Quote
        </Button>
      </div>

      {/* Coverage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Coverage</CardTitle>
            <Shield className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalCoverage.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">Across {currentPolicies.length} policies</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Monthly Premiums</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPremiums}</div>
            <p className="text-xs text-muted-foreground mt-1">Auto-pay enabled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Claim Status</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-orange-600 mt-1">Processing</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="current" className="space-y-4">
        <TabsList>
          <TabsTrigger value="current">Current Policies</TabsTrigger>
          <TabsTrigger value="available">Available Products</TabsTrigger>
          <TabsTrigger value="claims">Claims</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentPolicies.map((policy) => {
              const Icon = policy.icon;
              return (
                <Card key={policy.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{policy.type}</CardTitle>
                          <CardDescription>{policy.provider}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={policy.status === 'Active' ? 'default' : 'secondary'}>
                        {policy.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Coverage Amount</p>
                      <p className="text-xl font-bold">${policy.coverage.toLocaleString()}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground">Monthly Premium</p>
                      <p className="text-lg font-medium">${policy.premium}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground">Next Payment</p>
                      <p className="text-sm font-medium">{policy.nextPayment}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" onClick={() => handleManagePolicy(policy)}>Manage</Button>
                      <Button size="sm" variant="outline" onClick={handleContactClaims}>
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="available" className="space-y-6">
          <div className="relative mb-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1659352786973-82ae3af461a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN1cmFuY2UlMjBwcm90ZWN0aW9uJTIwZmFtaWx5fGVufDF8fHx8MTc1NzQ5ODY5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Family protection"
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-2xl font-bold mb-2">Protect Your Future</h2>
                <p className="text-lg">Find the right insurance coverage for you and your family</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableProducts.map((product) => {
              const Icon = product.icon;
              return (
                <Card key={product.id} className="relative">
                  {product.popular && (
                    <Badge className="absolute top-4 right-4 bg-orange-500">
                      Popular
                    </Badge>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle>{product.name}</CardTitle>
                        <CardDescription>{product.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Coverage</p>
                      <p className="font-medium">{product.coverage}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground">Starting at</p>
                      <p className="text-2xl font-bold">${product.startingPrice}<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Key Features</p>
                      <ul className="space-y-1">
                        {product.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button className="w-full" onClick={() => handleGetQuote(product)}>Get Quote</Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="claims" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recent Claims */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Claims</CardTitle>
                <CardDescription>Your insurance claim history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentClaims.map((claim) => (
                    <div key={claim.id} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{claim.type}</h4>
                        <Badge variant={
                          claim.status === 'Approved' ? 'default' : 
                          claim.status === 'Processing' ? 'secondary' : 'destructive'
                        }>
                          {claim.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{claim.description}</p>
                      <div className="flex justify-between text-sm">
                        <span>Claim #{claim.claimNumber}</span>
                        <span className="font-medium">${claim.amount.toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Filed on {claim.date}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={handleViewAllClaims}>
                  View All Claims
                </Button>
              </CardContent>
            </Card>

            {/* File New Claim */}
            <Card>
              <CardHeader>
                <CardTitle>File a New Claim</CardTitle>
                <CardDescription>Report an incident and start your claim process</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline" onClick={() => handleFileClaim('Auto')}>
                    <Car className="w-4 h-4 mr-2" />
                    Auto Claim
                  </Button>
                  <Button className="w-full justify-start" variant="outline" onClick={() => handleFileClaim('Home')}>
                    <Home className="w-4 h-4 mr-2" />
                    Home Claim
                  </Button>
                  <Button className="w-full justify-start" variant="outline" onClick={() => handleFileClaim('Life/Health')}>
                    <Heart className="w-4 h-4 mr-2" />
                    Life/Health Claim
                  </Button>
                </div>
                
                <div className="border-t border-border pt-4">
                  <h4 className="font-medium mb-2">Need Help?</h4>
                  <div className="space-y-2">
                    <Button variant="ghost" className="w-full justify-start p-2 h-auto" onClick={handleContactClaims}>
                      <Phone className="w-4 h-4 mr-2" />
                      <div className="text-left">
                        <p className="font-medium">Call Claims</p>
                        <p className="text-xs text-muted-foreground">1-800-CLAIMS-1</p>
                      </div>
                    </Button>
                    <Button variant="ghost" className="w-full justify-start p-2 h-auto" onClick={handleClaimsGuide}>
                      <FileText className="w-4 h-4 mr-2" />
                      <div className="text-left">
                        <p className="font-medium">Claims Guide</p>
                        <p className="text-xs text-muted-foreground">Learn the process</p>
                      </div>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <InsuranceQuoteDialog 
        open={isQuoteDialogOpen} 
        onOpenChange={setIsQuoteDialogOpen}
        selectedProduct={selectedProduct}
      />
    </div>
  );
}