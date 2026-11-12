import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Home, Car, GraduationCap, CreditCard, Check, Info } from 'lucide-react';
import { useAlert } from '../ui/notification-system';

interface ApplyLoanDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedProduct?: any;
}

const loanTypes = [
  {
    id: 'personal',
    name: 'Personal Loan',
    icon: CreditCard,
    description: 'Flexible loan for any purpose',
    interestRate: '6.99% - 24.99%',
    maxAmount: 50000,
    term: '2-7 years',
    features: ['No collateral required', 'Fixed interest rates', 'Quick approval'],
  },
  {
    id: 'auto',
    name: 'Auto Loan',
    icon: Car,
    description: 'Finance your next vehicle',
    interestRate: '3.99% - 8.99%',
    maxAmount: 100000,
    term: '1-8 years',
    features: ['Competitive rates', 'New & used cars', 'Pre-approval available'],
  },
  {
    id: 'home',
    name: 'Home Loan',
    icon: Home,
    description: 'Buy your dream home',
    interestRate: '6.25% - 7.50%',
    maxAmount: 1000000,
    term: '15-30 years',
    features: ['Low down payment options', 'First-time buyer programs', 'Rate lock available'],
  },
  {
    id: 'student',
    name: 'Student Loan',
    icon: GraduationCap,
    description: 'Invest in your education',
    interestRate: '4.99% - 12.99%',
    maxAmount: 200000,
    term: '5-20 years',
    features: ['Deferred payments', 'In-school deferment', 'Competitive rates'],
  },
];

export function ApplyLoanDialog({ open, onOpenChange, selectedProduct }: ApplyLoanDialogProps) {
  const [selectedLoanType, setSelectedLoanType] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [loanPurpose, setLoanPurpose] = useState('');
  const [employmentStatus, setEmploymentStatus] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');
  const [creditScore, setCreditScore] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { showError, showSuccess } = useAlert();

  const selectedLoan = loanTypes.find(loan => loan.id === selectedLoanType);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLoanType || !loanAmount || !employmentStatus || !annualIncome) {
      showError('Missing Fields', 'Please fill in all required fields');
      return;
    }

    const amount = parseFloat(loanAmount);
    const maxAmount = selectedLoan?.maxAmount || 0;
    if (amount > maxAmount) {
      showError('Amount Exceeded', `Maximum loan amount for this type is $${maxAmount.toLocaleString()}`);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    showSuccess('Application Submitted', 'Loan application submitted successfully! We\'ll review and get back to you within 24 hours.');
    
    // Reset form
    setSelectedLoanType('');
    setLoanAmount('');
    setLoanPurpose('');
    setEmploymentStatus('');
    setAnnualIncome('');
    setCreditScore('');
    setIsLoading(false);
    onOpenChange(false);
  };

  useEffect(() => {
    if (open) {
      // Reset form when dialog opens
      setSelectedLoanType('');
      setLoanAmount('');
      setLoanPurpose('');
      setEmploymentStatus('');
      setAnnualIncome('');
      setCreditScore('');
      
      // Pre-select loan type if selectedProduct is provided
      if (selectedProduct) {
        // Map product names to loan type IDs
        const productToLoanTypeMap: { [key: string]: string } = {
          'Home Mortgage': 'home',
          'Auto Loan': 'auto', 
          'Personal Loan': 'personal',
          'Student Loan Refinancing': 'student'
        };
        
        const loanTypeId = productToLoanTypeMap[selectedProduct.name];
        if (loanTypeId) {
          setSelectedLoanType(loanTypeId);
        }
      }
    }
  }, [open, selectedProduct]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Apply for a Loan</DialogTitle>
          <DialogDescription>
            Choose the loan type that best fits your needs and complete the application.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 py-4">
            {/* Loan Type Selection */}
            <div className="grid gap-4">
              <Label>Choose Loan Type</Label>
              <div className="grid gap-3">
                {loanTypes.map((loanType) => {
                  const Icon = loanType.icon;
                  return (
                    <Card 
                      key={loanType.id}
                      className={`cursor-pointer transition-all ${
                        selectedLoanType === loanType.id 
                          ? 'ring-2 ring-primary border-primary' 
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedLoanType(loanType.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{loanType.name}</CardTitle>
                              <CardDescription>{loanType.description}</CardDescription>
                            </div>
                          </div>
                          {selectedLoanType === loanType.id && (
                            <Check className="w-5 h-5 text-primary" />
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {loanType.features.map((feature, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Interest Rate</span>
                            <p className="font-medium">{loanType.interestRate}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Max Amount</span>
                            <p className="font-medium">${loanType.maxAmount.toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Term</span>
                            <p className="font-medium">{loanType.term}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {selectedLoanType && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="loan-amount">Loan Amount</Label>
                  <Input
                    id="loan-amount"
                    type="number"
                    step="1000"
                    placeholder={`Up to $${selectedLoan?.maxAmount.toLocaleString()}`}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="loan-purpose">Loan Purpose</Label>
                  <Select value={loanPurpose} onValueChange={setLoanPurpose}>
                    <SelectTrigger>
                      <SelectValue placeholder="What will you use this loan for?" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedLoanType === 'personal' && (
                        <>
                          <SelectItem value="debt-consolidation">Debt Consolidation</SelectItem>
                          <SelectItem value="home-improvement">Home Improvement</SelectItem>
                          <SelectItem value="major-purchase">Major Purchase</SelectItem>
                          <SelectItem value="medical">Medical Expenses</SelectItem>
                          <SelectItem value="vacation">Vacation</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </>
                      )}
                      {selectedLoanType === 'auto' && (
                        <>
                          <SelectItem value="new-car">New Car</SelectItem>
                          <SelectItem value="used-car">Used Car</SelectItem>
                          <SelectItem value="refinance">Refinance Existing Loan</SelectItem>
                        </>
                      )}
                      {selectedLoanType === 'home' && (
                        <>
                          <SelectItem value="purchase">Home Purchase</SelectItem>
                          <SelectItem value="refinance">Refinance</SelectItem>
                          <SelectItem value="construction">Construction</SelectItem>
                        </>
                      )}
                      {selectedLoanType === 'student' && (
                        <>
                          <SelectItem value="undergraduate">Undergraduate</SelectItem>
                          <SelectItem value="graduate">Graduate School</SelectItem>
                          <SelectItem value="professional">Professional School</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="employment-status">Employment Status</Label>
                  <Select value={employmentStatus} onValueChange={setEmploymentStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your employment status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-time Employed</SelectItem>
                      <SelectItem value="part-time">Part-time Employed</SelectItem>
                      <SelectItem value="self-employed">Self-employed</SelectItem>
                      <SelectItem value="contract">Contract Worker</SelectItem>
                      <SelectItem value="retired">Retired</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="unemployed">Unemployed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="annual-income">Annual Income</Label>
                  <Input
                    id="annual-income"
                    type="number"
                    placeholder="Your total annual income"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(e.target.value)}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="credit-score">Credit Score (Optional)</Label>
                  <Select value={creditScore} onValueChange={setCreditScore}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your credit score range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent (750+)</SelectItem>
                      <SelectItem value="good">Good (700-749)</SelectItem>
                      <SelectItem value="fair">Fair (650-699)</SelectItem>
                      <SelectItem value="poor">Poor (600-649)</SelectItem>
                      <SelectItem value="very-poor">Very Poor (Below 600)</SelectItem>
                      <SelectItem value="unknown">I don't know</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Card className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Info className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-blue-800 dark:text-blue-200">Next Steps</span>
                    </div>
                    <div className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                      <p>• We'll perform a soft credit check (won't affect your score)</p>
                      <p>• You'll receive a decision within 24 hours</p>
                      <p>• If approved, funds can be available in 1-3 business days</p>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading || !selectedLoanType}>
              {isLoading ? (
                <>Submitting Application...</>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Submit Application
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}