import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent } from '../ui/card';
import { CreditCard, Calculator, Check, AlertCircle } from 'lucide-react';
import { useToast } from '../ui/notification-system';

interface LoanPaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedLoan?: any;
  onPaymentSuccess?: (loanId: string, paymentAmount: number) => void;
}

export function LoanPaymentDialog({ open, onOpenChange, selectedLoan, onPaymentSuccess }: LoanPaymentDialogProps) {
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentType, setPaymentType] = useState('regular');
  const [fundingSource, setFundingSource] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const calculateSavings = () => {
    if (!selectedLoan || !paymentAmount) return null;
    
    const amount = parseFloat(paymentAmount);
    const extraPayment = amount - selectedLoan.monthlyPayment;
    
    if (extraPayment <= 0) return null;
    
    // Simplified calculation for demo
    const monthsReduced = Math.floor(extraPayment / (selectedLoan.currentBalance * 0.01));
    const interestSaved = extraPayment * 0.5; // Simplified
    
    return { monthsReduced, interestSaved };
  };

  const savings = calculateSavings();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentAmount || !fundingSource) {
      toast.error('Missing Fields', 'Please fill in all required fields');
      return;
    }

    const amount = parseFloat(paymentAmount);
    if (selectedLoan && amount < selectedLoan.monthlyPayment) {
      toast.error('Invalid Amount', `Minimum payment amount is $${selectedLoan.monthlyPayment.toLocaleString()}`);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Payment Processed', `Payment of $${amount.toLocaleString()} processed successfully!`);
    
    // Reset form
    setPaymentAmount('');
    setPaymentType('regular');
    setFundingSource('');
    setIsLoading(false);
    onOpenChange(false);
    
    if (onPaymentSuccess) {
      onPaymentSuccess(selectedLoan.id, amount);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Make Loan Payment</DialogTitle>
          <DialogDescription>
            {selectedLoan ? `Make a payment for your ${selectedLoan.type}` : 'Make a payment for your loan'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {selectedLoan && (
              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Current Balance</span>
                      <p className="font-semibold">${selectedLoan.currentBalance.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Monthly Payment</span>
                      <p className="font-semibold">${selectedLoan.monthlyPayment.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Interest Rate</span>
                      <p className="font-semibold">{selectedLoan.interestRate}%</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Next Payment</span>
                      <p className="font-semibold">{selectedLoan.nextPayment}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            
            <div className="grid gap-2">
              <Label htmlFor="payment-type">Payment Type</Label>
              <Select value={paymentType} onValueChange={setPaymentType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="regular">Regular Payment</SelectItem>
                  <SelectItem value="extra">Extra Payment</SelectItem>
                  <SelectItem value="payoff">Pay Off Loan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="payment-amount">Payment Amount</Label>
                {selectedLoan && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setPaymentAmount(selectedLoan.monthlyPayment.toString())}
                  >
                    Min: ${selectedLoan.monthlyPayment.toLocaleString()}
                  </Button>
                )}
              </div>
              <Input
                id="payment-amount"
                type="number"
                step="0.01"
                placeholder={selectedLoan ? `Minimum $${selectedLoan.monthlyPayment.toLocaleString()}` : "0.00"}
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                required
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="funding-source">Payment From</Label>
              <Select value={fundingSource} onValueChange={setFundingSource}>
                <SelectTrigger>
                  <SelectValue placeholder="Select account" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="checking">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Main Checking - $12,450.75
                    </div>
                  </SelectItem>
                  <SelectItem value="savings">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      High-Yield Savings - $45,230.50
                    </div>
                  </SelectItem>
                  <SelectItem value="external">External Bank Account</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {savings && savings.monthsReduced > 0 && (
              <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calculator className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-800 dark:text-green-200">Extra Payment Benefits</span>
                  </div>
                  <div className="text-sm space-y-1">
                    <p className="text-green-700 dark:text-green-300">
                      • Save approximately ${savings.interestSaved.toFixed(2)} in interest
                    </p>
                    <p className="text-green-700 dark:text-green-300">
                      • Reduce loan term by ~{savings.monthsReduced} months
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {paymentType === 'payoff' && selectedLoan && (
              <Card className="bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800">
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    <span className="font-medium text-yellow-800 dark:text-yellow-200">Payoff Amount</span>
                  </div>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    To pay off this loan in full, you'll need ${selectedLoan.currentBalance.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>Processing...</>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Make Payment
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}