import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calculator, Home, Car, GraduationCap, CreditCard, Calendar, Percent, DollarSign, TrendingDown, Plus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApplyLoanDialog } from '../dialogs/apply-loan-dialog';
import { LoanPaymentDialog } from '../dialogs/loan-payment-dialog';
import { useToast } from '../ui/notification-system';

const initialLoans = [
  {
    id: '1',
    type: 'Home Mortgage',
    lender: 'FinanceHub Mortgage',
    originalAmount: 280000,
    currentBalance: 245000,
    interestRate: 3.25,
    monthlyPayment: 1850,
    nextPayment: '2025-01-15',
    term: 30,
    remainingTerm: 26.5,
    icon: Home,
  },
  {
    id: '2',
    type: 'Auto Loan',
    lender: 'FinanceHub Auto',
    originalAmount: 35000,
    currentBalance: 18500,
    interestRate: 4.5,
    monthlyPayment: 625,
    nextPayment: '2025-01-20',
    term: 5,
    remainingTerm: 2.8,
    icon: Car,
  },
  {
    id: '3',
    type: 'Student Loan',
    lender: 'Federal Student Aid',
    originalAmount: 45000,
    currentBalance: 22000,
    interestRate: 5.8,
    monthlyPayment: 385,
    nextPayment: '2025-01-10',
    term: 10,
    remainingTerm: 4.2,
    icon: GraduationCap,
  },
];

const loanProducts = [
  {
    id: '1',
    name: 'Home Mortgage',
    description: 'Fixed and adjustable rate mortgages',
    minRate: 3.15,
    maxAmount: 2000000,
    terms: ['15 years', '30 years'],
    features: ['No origination fees', 'Online application', 'Pre-approval'],
    icon: Home,
  },
  {
    id: '2',
    name: 'Auto Loan',
    description: 'New and used vehicle financing',
    minRate: 3.99,
    maxAmount: 100000,
    terms: ['3 years', '5 years', '7 years'],
    features: ['Same-day approval', 'No prepayment penalty', 'Dealer partnerships'],
    icon: Car,
  },
  {
    id: '3',
    name: 'Personal Loan',
    description: 'Unsecured loans for any purpose',
    minRate: 5.99,
    maxAmount: 50000,
    terms: ['2 years', '3 years', '5 years'],
    features: ['No collateral required', 'Fixed rates', 'Fast funding'],
    icon: CreditCard,
  },
  {
    id: '4',
    name: 'Student Loan Refinancing',
    description: 'Lower your student loan payments',
    minRate: 2.95,
    maxAmount: 300000,
    terms: ['5 years', '10 years', '15 years'],
    features: ['Rate reduction', 'No fees', 'Flexible repayment'],
    icon: GraduationCap,
  },
];

export function Loans() {
  const [loanAmount, setLoanAmount] = useState('250000');
  const [interestRate, setInterestRate] = useState('3.5');
  const [loanTerm, setLoanTerm] = useState('30');
  const [currentLoans, setCurrentLoans] = useState(initialLoans);
  const toast = useToast();
  const navigate = useNavigate();
  
  // Dialog states
  const [isApplyLoanDialogOpen, setIsApplyLoanDialogOpen] = useState(false);
  const [isLoanPaymentDialogOpen, setIsLoanPaymentDialogOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState<any>(null);
  const [selectedLoanProduct, setSelectedLoanProduct] = useState<any>(null);

  const handleMakePayment = (loan: any) => {
    setSelectedLoan(loan);
    setIsLoanPaymentDialogOpen(true);
  };

  const handlePaymentSuccess = (loanId: string, paymentAmount: number) => {
    setCurrentLoans(prev => 
      prev.map(loan => {
        if (loan.id === loanId) {
          const newBalance = Math.max(0, loan.currentBalance - paymentAmount);
          return {
            ...loan,
            currentBalance: newBalance
          };
        }
        return loan;
      })
    );
    toast.success('Loan Updated', `Your loan balance has been updated. New balance reflects your payment of $${paymentAmount.toLocaleString()}.`);
  };

  const handleApplyForLoan = (product?: any) => {
    // Go directly to the loan application dialog
    if (product) {
      setSelectedLoanProduct(product);
    }
    setIsApplyLoanDialogOpen(true);
  };

  const handleLearnMore = (product: any) => {
    toast.info(
      `Learn About ${product.name}`,
      `${product.description} - Starting at ${product.minRate}% with a max amount of $${product.maxAmount.toLocaleString()}. Available terms: ${product.terms.join(', ')}`
    );
  };

  const handleViewDetails = (loan: any) => {
    navigate(`/loan-details/${loan.id}`);
  };

  const totalBalance = currentLoans.reduce((sum, loan) => sum + loan.currentBalance, 0);
  const totalPayments = currentLoans.reduce((sum, loan) => sum + loan.monthlyPayment, 0);

  // Loan calculator
  const calculateMonthlyPayment = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate) / 100 / 12;
    const payments = parseFloat(loanTerm) * 12;
    
    if (rate === 0) return principal / payments;
    
    const payment = (principal * rate * Math.pow(1 + rate, payments)) / (Math.pow(1 + rate, payments) - 1);
    return payment;
  };

  const monthlyPayment = calculateMonthlyPayment();
  const totalInterest = (monthlyPayment * parseFloat(loanTerm) * 12) - parseFloat(loanAmount);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Loans</h1>
          <p className="text-muted-foreground">Manage your loans and explore financing options</p>
        </div>
        <Button onClick={() => handleApplyForLoan()}>
          <Plus className="w-4 h-4 mr-2" />
          Apply for Loan
        </Button>
      </div>

      {/* Loan Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Loan Balance</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBalance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Across {currentLoans.length} loans</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Monthly Payments</CardTitle>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPayments.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">Auto-pay enabled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Average Interest Rate</CardTitle>
            <Percent className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(currentLoans.reduce((sum, loan) => sum + loan.interestRate, 0) / currentLoans.length).toFixed(2)}%
            </div>
            <p className="text-xs text-green-600 mt-1">
              <TrendingDown className="w-3 h-3 inline mr-1" />
              Below market average
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="current" className="space-y-4">
        <TabsList>
          <TabsTrigger value="current">Current Loans</TabsTrigger>
          <TabsTrigger value="available">Available Loans</TabsTrigger>
          <TabsTrigger value="calculator">Loan Calculator</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {currentLoans.map((loan) => {
              const Icon = loan.icon;
              const payoffPercentage = ((loan.originalAmount - loan.currentBalance) / loan.originalAmount) * 100;
              
              return (
                <Card key={loan.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{loan.type}</CardTitle>
                          <CardDescription>{loan.lender}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Current Balance</p>
                        <p className="text-xl font-bold">${loan.currentBalance.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Monthly Payment</p>
                        <p className="text-xl font-bold">${loan.monthlyPayment.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Loan Progress</span>
                        <span className="font-medium">{payoffPercentage.toFixed(1)}% paid off</span>
                      </div>
                      <Progress value={payoffPercentage} />
                      <p className="text-xs text-muted-foreground mt-1">
                        ${(loan.originalAmount - loan.currentBalance).toLocaleString()} of ${loan.originalAmount.toLocaleString()} paid
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Interest Rate</p>
                        <p className="font-medium">{loan.interestRate}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Remaining Term</p>
                        <p className="font-medium">{loan.remainingTerm} years</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Next Payment</p>
                        <p className="font-medium">{loan.nextPayment}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" onClick={() => handleMakePayment(loan)}>Make Payment</Button>
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => handleViewDetails(loan)}>View Details</Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="available" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loanProducts.map((product) => {
              const Icon = product.icon;
              return (
                <Card key={product.id}>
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
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Starting Rate</p>
                        <p className="text-xl font-bold">{product.minRate}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Max Amount</p>
                        <p className="text-xl font-bold">${(product.maxAmount / 1000).toFixed(0)}K</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Available Terms</p>
                      <div className="flex gap-2">
                        {product.terms.map((term, index) => (
                          <Badge key={index} variant="outline">{term}</Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Features</p>
                      <ul className="space-y-1">
                        {product.features.map((feature, index) => (
                          <li key={index} className="text-sm flex items-center gap-2">
                            <div className="w-1 h-1 bg-primary rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button className="flex-1" onClick={() => handleApplyForLoan(product)}>Apply Now</Button>
                      <Button variant="outline" className="flex-1" onClick={() => handleLearnMore(product)}>Learn More</Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="calculator" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calculator Inputs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Loan Calculator
                </CardTitle>
                <CardDescription>Calculate your monthly payments and total interest</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="loan-amount">Loan Amount</Label>
                  <Input
                    id="loan-amount"
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    placeholder="250000"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="interest-rate">Interest Rate (%)</Label>
                  <Input
                    id="interest-rate"
                    type="number"
                    step="0.01"
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    placeholder="3.5"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="loan-term">Loan Term (years)</Label>
                  <Select value={loanTerm} onValueChange={setLoanTerm}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 years</SelectItem>
                      <SelectItem value="20">20 years</SelectItem>
                      <SelectItem value="25">25 years</SelectItem>
                      <SelectItem value="30">30 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  type="button" 
                  className="w-full" 
                  onClick={() => {
                    // Force recalculation by triggering a re-render
                    const currentAmount = loanAmount;
                    setLoanAmount('');
                    setTimeout(() => setLoanAmount(currentAmount), 0);
                    toast.info('Calculator Updated', 'Loan calculations have been updated with your new parameters.');
                  }}
                >
                  Recalculate
                </Button>
              </CardContent>
            </Card>

            {/* Calculator Results */}
            <Card>
              <CardHeader>
                <CardTitle>Calculation Results</CardTitle>
                <CardDescription>Based on your loan parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="text-center p-4 bg-primary/5 rounded-lg">
                    <p className="text-sm text-muted-foreground">Monthly Payment</p>
                    <p className="text-3xl font-bold">${monthlyPayment.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Total Interest</p>
                      <p className="text-xl font-bold">${totalInterest.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Total Paid</p>
                      <p className="text-xl font-bold">${(monthlyPayment * parseFloat(loanTerm) * 12).toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button className="w-full" onClick={() => handleApplyForLoan()}>Apply for This Loan</Button>
                  <Button variant="outline" className="w-full">Get Pre-Approved</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <ApplyLoanDialog 
        open={isApplyLoanDialogOpen} 
        onOpenChange={setIsApplyLoanDialogOpen}
        selectedProduct={selectedLoanProduct}
      />
      
      <LoanPaymentDialog 
        open={isLoanPaymentDialogOpen} 
        onOpenChange={setIsLoanPaymentDialogOpen}
        selectedLoan={selectedLoan}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}