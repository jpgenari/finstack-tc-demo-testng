import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { TrendingUp, Target, Shield, BarChart3, Check } from 'lucide-react';
import { useToast } from '../ui/notification-system';

interface NewInvestmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedProduct?: any;
  onInvestmentComplete?: (investment: any) => void;
}

const investmentOptions = [
  {
    id: 'conservative',
    name: 'Conservative Portfolio',
    icon: Shield,
    description: 'Low risk, steady growth',
    expectedReturn: '4-6%',
    riskLevel: 'Low',
    allocation: { stocks: 30, bonds: 60, cash: 10 },
    minInvestment: 500,
  },
  {
    id: 'balanced',
    name: 'Balanced Portfolio',
    icon: Target,
    description: 'Moderate risk, balanced growth',
    expectedReturn: '6-8%',
    riskLevel: 'Medium',
    allocation: { stocks: 60, bonds: 30, cash: 10 },
    minInvestment: 1000,
  },
  {
    id: 'aggressive',
    name: 'Growth Portfolio',
    icon: TrendingUp,
    description: 'Higher risk, higher potential returns',
    expectedReturn: '8-12%',
    riskLevel: 'High',
    allocation: { stocks: 80, bonds: 15, cash: 5 },
    minInvestment: 1000,
  },
  {
    id: 'custom',
    name: 'Custom Portfolio',
    icon: BarChart3,
    description: 'Build your own investment mix',
    expectedReturn: 'Varies',
    riskLevel: 'Custom',
    allocation: { stocks: 0, bonds: 0, cash: 0 },
    minInvestment: 100,
  },
];

export function NewInvestmentDialog({ open, onOpenChange, selectedProduct, onInvestmentComplete }: NewInvestmentDialogProps) {
  const [selectedPortfolio, setSelectedPortfolio] = useState('');
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [fundingSource, setFundingSource] = useState('');
  const [investmentGoal, setInvestmentGoal] = useState('');
  const [timeHorizon, setTimeHorizon] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const selectedOption = investmentOptions.find(option => option.id === selectedPortfolio);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPortfolio || !investmentAmount || !fundingSource) {
      toast.error('Required Fields', 'Please fill in all required fields');
      return;
    }

    const amount = parseFloat(investmentAmount);
    const minInvestment = selectedOption?.minInvestment || 0;
    if (amount < minInvestment) {
      toast.error('Minimum Investment', `Minimum investment for this portfolio is $${minInvestment}`);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success('Investment Started', `Investment of $${investmentAmount} started successfully!`);
    
    // Call the callback to update portfolio
    if (onInvestmentComplete) {
      onInvestmentComplete({
        product: selectedProduct,
        portfolio: selectedOption,
        amount: amount,
        fundingSource: fundingSource,
        goal: investmentGoal,
        horizon: timeHorizon,
      });
    }
    
    // Reset form
    setSelectedPortfolio('');
    setInvestmentAmount('');
    setFundingSource('');
    setInvestmentGoal('');
    setTimeHorizon('');
    setIsLoading(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Start New Investment</DialogTitle>
          <DialogDescription>
            Choose an investment portfolio that matches your goals and risk tolerance.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 py-4">
            {/* Portfolio Selection */}
            <div className="grid gap-4">
              <Label>Choose Investment Portfolio</Label>
              <div className="grid gap-3">
                {investmentOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <Card 
                      key={option.id}
                      className={`cursor-pointer transition-all ${
                        selectedPortfolio === option.id 
                          ? 'ring-2 ring-primary border-primary' 
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedPortfolio(option.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{option.name}</CardTitle>
                              <CardDescription>{option.description}</CardDescription>
                            </div>
                          </div>
                          {selectedPortfolio === option.id && (
                            <Check className="w-5 h-5 text-primary" />
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <span className="text-sm text-muted-foreground">Expected Return</span>
                            <p className="font-medium">{option.expectedReturn}</p>
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Risk Level</span>
                            <Badge variant={
                              option.riskLevel === 'Low' ? 'secondary' :
                              option.riskLevel === 'Medium' ? 'default' :
                              option.riskLevel === 'High' ? 'destructive' : 'outline'
                            }>
                              {option.riskLevel}
                            </Badge>
                          </div>
                        </div>
                        
                        {option.id !== 'custom' && (
                          <div className="space-y-1">
                            <span className="text-sm text-muted-foreground">Asset Allocation</span>
                            <div className="flex gap-2 text-xs">
                              <span>Stocks: {option.allocation.stocks}%</span>
                              <span>Bonds: {option.allocation.bonds}%</span>
                              <span>Cash: {option.allocation.cash}%</span>
                            </div>
                          </div>
                        )}
                        
                        <div className="mt-2 text-sm">
                          <span className="text-muted-foreground">Min. Investment: </span>
                          <span className="font-medium">${option.minInvestment}</span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {selectedPortfolio && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="investment-amount">Investment Amount</Label>
                  <Input
                    id="investment-amount"
                    type="number"
                    step="0.01"
                    placeholder={`Minimum $${selectedOption?.minInvestment}`}
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(e.target.value)}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="funding-source">Funding Source</Label>
                  <Select value={fundingSource} onValueChange={setFundingSource}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select funding source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="checking">Main Checking - $12,450.75</SelectItem>
                      <SelectItem value="savings">High-Yield Savings - $45,230.50</SelectItem>
                      <SelectItem value="external">External Bank Account</SelectItem>
                      <SelectItem value="recurring">Set up recurring investment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="investment-goal">Investment Goal</Label>
                  <Select value={investmentGoal} onValueChange={setInvestmentGoal}>
                    <SelectTrigger>
                      <SelectValue placeholder="What's this investment for?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="retirement">Retirement</SelectItem>
                      <SelectItem value="emergency">Emergency Fund</SelectItem>
                      <SelectItem value="house">House Down Payment</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="vacation">Vacation</SelectItem>
                      <SelectItem value="general">General Wealth Building</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="time-horizon">Time Horizon</Label>
                  <Select value={timeHorizon} onValueChange={setTimeHorizon}>
                    <SelectTrigger>
                      <SelectValue placeholder="How long do you plan to invest?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">Less than 2 years</SelectItem>
                      <SelectItem value="medium">2-5 years</SelectItem>
                      <SelectItem value="long">5-10 years</SelectItem>
                      <SelectItem value="verylong">More than 10 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading || !selectedPortfolio}>
              {isLoading ? (
                <>Starting Investment...</>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Start Investing
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}