import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { 
  User, 
  CreditCard, 
  PiggyBank, 
  Building2,
  TrendingUp,
  Shield,
  Check,
  X,
  ChevronRight,
  Star
} from 'lucide-react';
import { useToast } from '../ui/notification-system';

interface OpenAccountDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OpenAccountDialog({ open, onOpenChange }: OpenAccountDialogProps) {
  const [step, setStep] = useState<'type' | 'details' | 'verification' | 'success'>('type');
  const [selectedAccountType, setSelectedAccountType] = useState<string>('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    ssn: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    employmentStatus: '',
    annualIncome: '',
    initialDeposit: ''
  });
  const toast = useToast();

  // Reset dialog state when it closes
  const handleClose = () => {
    setStep('type');
    setSelectedAccountType('');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      ssn: '',
      dateOfBirth: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      employmentStatus: '',
      annualIncome: '',
      initialDeposit: ''
    });
    onOpenChange(false);
  };

  const accountTypes = [
    {
      id: 'checking',
      name: 'Essential Checking',
      description: 'Perfect for everyday banking with no monthly fees',
      icon: CreditCard,
      features: ['No monthly maintenance fee', 'Mobile check deposit', 'Free online banking', 'Overdraft protection'],
      minDeposit: 0,
      rate: null
    },
    {
      id: 'savings',
      name: 'High-Yield Savings',
      description: 'Grow your money with competitive interest rates',
      icon: PiggyBank,
      features: ['4.50% APY', 'No minimum balance', 'FDIC insured', 'Easy online transfers'],
      minDeposit: 100,
      rate: '4.50%'
    },
    {
      id: 'business',
      name: 'Business Banking',
      description: 'Comprehensive solutions for your business needs',
      icon: Building2,
      features: ['Business debit card', 'Merchant services', 'Payroll solutions', 'Business loans'],
      minDeposit: 500,
      rate: null
    },
    {
      id: 'investment',
      name: 'Investment Account',
      description: 'Start building wealth with our investment platform',
      icon: TrendingUp,
      features: ['Commission-free trades', 'Robo-advisor', 'Research tools', 'Tax optimization'],
      minDeposit: 1000,
      rate: null
    }
  ];

  const handleAccountSelect = (accountId: string) => {
    setSelectedAccountType(accountId);
  };

  const handleNext = () => {
    if (step === 'type' && selectedAccountType) {
      setStep('details');
    } else if (step === 'details') {
      setStep('verification');
    } else if (step === 'verification') {
      setStep('success');
      setTimeout(() => {
        toast.success('Account Application Submitted', 'We will review your application and contact you within 24 hours.');
        onOpenChange(false);
      }, 3000);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isFormValid = () => {
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'ssn', 'dateOfBirth'];
    return requiredFields.every(field => formData[field as keyof typeof formData]?.trim());
  };

  const selectedAccount = accountTypes.find(type => type.id === selectedAccountType);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            Open New Account
          </DialogTitle>
          <DialogDescription>
            Choose your account type and provide your information to open a new bank account with FinStack.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Progress Steps */}
          <div className="flex items-center justify-center space-x-4">
            {[
              { id: 'type', label: 'Account Type' },
              { id: 'details', label: 'Personal Details' },
              { id: 'verification', label: 'Verification' },
              { id: 'success', label: 'Complete' }
            ].map((stepItem, index) => (
              <div key={stepItem.id} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === stepItem.id 
                    ? 'bg-blue-600 text-white' 
                    : index < ['type', 'details', 'verification', 'success'].indexOf(step)
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {index < ['type', 'details', 'verification', 'success'].indexOf(step) ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className="ml-2 text-sm text-gray-600">{stepItem.label}</span>
                {index < 3 && <ChevronRight className="w-4 h-4 ml-4 text-gray-400" />}
              </div>
            ))}
          </div>

          {/* Step 1: Account Type Selection */}
          {step === 'type' && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Choose Your Account Type</h3>
                <p className="text-muted-foreground">Select the account that best fits your needs</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {accountTypes.map((account) => {
                  const Icon = account.icon;
                  return (
                    <Card 
                      key={account.id}
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        selectedAccountType === account.id 
                          ? 'ring-2 ring-blue-500 border-blue-500' 
                          : 'border-gray-200'
                      }`}
                      onClick={() => handleAccountSelect(account.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-semibold">{account.name}</h4>
                              {account.rate && (
                                <Badge className="bg-green-100 text-green-800">
                                  {account.rate} APY
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{account.description}</p>
                            
                            <div className="space-y-1">
                              {account.features.slice(0, 3).map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-xs">
                                  <Check className="w-3 h-3 text-green-600" />
                                  <span>{feature}</span>
                                </div>
                              ))}
                            </div>
                            
                            <div className="mt-3 pt-3 border-t">
                              <p className="text-xs text-muted-foreground">
                                Minimum deposit: ${account.minDeposit.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Personal Details */}
          {step === 'details' && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Personal Information</h3>
                <p className="text-muted-foreground">We need some basic information to open your account</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input 
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="Enter your first name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input 
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="Enter your last name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input 
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input 
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="ssn">Social Security Number *</Label>
                    <Input 
                      id="ssn"
                      value={formData.ssn}
                      onChange={(e) => handleInputChange('ssn', e.target.value)}
                      placeholder="XXX-XX-XXXX"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input 
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input 
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Enter your address"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input 
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="City"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">ZIP Code</Label>
                      <Input 
                        id="zipCode"
                        value={formData.zipCode}
                        onChange={(e) => handleInputChange('zipCode', e.target.value)}
                        placeholder="12345"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Verification */}
          {step === 'verification' && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Review & Confirm</h3>
                <p className="text-muted-foreground">Please review your information before submitting</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Account Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedAccount && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <selectedAccount.icon className="w-5 h-5 text-blue-600" />
                          <span className="font-medium">{selectedAccount.name}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{selectedAccount.description}</p>
                        <div className="text-sm">
                          <p><strong>Minimum Deposit:</strong> ${selectedAccount.minDeposit.toLocaleString()}</p>
                          {selectedAccount.rate && (
                            <p><strong>Interest Rate:</strong> {selectedAccount.rate} APY</p>
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                      <p><strong>Email:</strong> {formData.email}</p>
                      <p><strong>Phone:</strong> {formData.phone}</p>
                      <p><strong>Date of Birth:</strong> {formData.dateOfBirth}</p>
                      {formData.address && (
                        <p><strong>Address:</strong> {formData.address}, {formData.city} {formData.zipCode}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900 mb-1">Security & Privacy</h4>
                      <p className="text-sm text-blue-800">
                        Your information is encrypted and protected. We will verify your identity using secure methods before activating your account.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 'success' && (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-2">Application Submitted!</h3>
                <p className="text-muted-foreground">
                  Thank you for choosing FinStack. We'll review your application and contact you within 24 hours.
                </p>
              </div>

              <Card>
                <CardContent className="p-6">
                  <h4 className="font-medium mb-3">Next Steps:</h4>
                  <div className="space-y-2 text-sm text-left">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium">1</div>
                      <span>Identity verification (may require additional documents)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium">2</div>
                      <span>Account approval and setup</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium">3</div>
                      <span>Receive account details and debit card</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between pt-6 border-t">
            <Button variant="outline" onClick={handleClose}>
              {step === 'success' ? 'Close' : 'Cancel'}
            </Button>
            
            {step !== 'success' && (
              <Button 
                onClick={handleNext}
                disabled={
                  (step === 'type' && !selectedAccountType) ||
                  (step === 'details' && !isFormValid())
                }
              >
                {step === 'verification' ? 'Submit Application' : 'Continue'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}