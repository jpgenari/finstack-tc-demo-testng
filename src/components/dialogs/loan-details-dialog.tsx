import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { 
  Calendar,
  DollarSign,
  Percent,
  Clock,
  Building,
  FileText,
  Calculator,
  TrendingDown,
  CreditCard,
  Home,
  Car,
  GraduationCap
} from 'lucide-react';

interface LoanDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedLoan: any;
}

export function LoanDetailsDialog({
  open,
  onOpenChange,
  selectedLoan
}: LoanDetailsDialogProps) {
  if (!selectedLoan) return null;

  const Icon = selectedLoan.icon;
  const payoffPercentage = ((selectedLoan.originalAmount - selectedLoan.currentBalance) / selectedLoan.originalAmount) * 100;
  const totalInterestPaid = (selectedLoan.originalAmount - selectedLoan.currentBalance) - (selectedLoan.originalAmount - selectedLoan.currentBalance);
  const remainingInterest = (selectedLoan.monthlyPayment * selectedLoan.remainingTerm * 12) - selectedLoan.currentBalance;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div>{selectedLoan.type} Details</div>
              <p className="text-sm text-muted-foreground font-normal">{selectedLoan.lender}</p>
            </div>
          </DialogTitle>
          <DialogDescription>
            View comprehensive details about your {selectedLoan.type.toLowerCase()}, including payment information, loan progress, and account details.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Current Balance</CardTitle>
                <DollarSign className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${selectedLoan.currentBalance.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  of ${selectedLoan.originalAmount.toLocaleString()} original
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Monthly Payment</CardTitle>
                <Calendar className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${selectedLoan.monthlyPayment.toLocaleString()}</div>
                <p className="text-xs text-green-600 mt-1">Auto-pay enabled</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Interest Rate</CardTitle>
                <Percent className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{selectedLoan.interestRate}%</div>
                <p className="text-xs text-green-600 mt-1">
                  <TrendingDown className="w-3 h-3 inline mr-1" />
                  Below market rate
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Remaining Term</CardTitle>
                <Clock className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{selectedLoan.remainingTerm}y</div>
                <p className="text-xs text-muted-foreground mt-1">
                  of {selectedLoan.term} year term
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Loan Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Loan Progress
              </CardTitle>
              <CardDescription>Track your payoff progress and savings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Amount Paid Off</span>
                  <span className="font-medium">{payoffPercentage.toFixed(1)}% complete</span>
                </div>
                <Progress value={payoffPercentage} className="h-3" />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>${(selectedLoan.originalAmount - selectedLoan.currentBalance).toLocaleString()} paid</span>
                  <span>${selectedLoan.currentBalance.toLocaleString()} remaining</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Total Paid</p>
                  <p className="text-lg font-bold">${(selectedLoan.originalAmount - selectedLoan.currentBalance).toLocaleString()}</p>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Est. Total Interest</p>
                  <p className="text-lg font-bold">${remainingInterest.toLocaleString()}</p>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Payoff Date</p>
                  <p className="text-lg font-bold">
                    {new Date(new Date().getFullYear() + Math.floor(selectedLoan.remainingTerm), new Date().getMonth()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Loan Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Loan Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Loan ID:</span>
                    <span className="font-medium">#{selectedLoan.id.padStart(8, '0')}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Original Amount:</span>
                    <span className="font-medium">${selectedLoan.originalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current Balance:</span>
                    <span className="font-medium">${selectedLoan.currentBalance.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Interest Rate:</span>
                    <span className="font-medium">{selectedLoan.interestRate}% APR</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Loan Term:</span>
                    <span className="font-medium">{selectedLoan.term} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Remaining Term:</span>
                    <span className="font-medium">{selectedLoan.remainingTerm} years</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monthly Payment:</span>
                    <span className="font-medium">${selectedLoan.monthlyPayment.toLocaleString()}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Next Payment Due:</span>
                    <span className="font-medium">{new Date(selectedLoan.nextPayment).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Method:</span>
                    <span className="font-medium">Auto-Pay (Checking •••• 1234)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Status:</span>
                    <Badge variant="secondary" className="text-green-600">Current</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Payment:</span>
                    <span className="font-medium">
                      {new Date(new Date(selectedLoan.nextPayment).getTime() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lender Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                Lender Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lender:</span>
                    <span className="font-medium">{selectedLoan.lender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Servicer:</span>
                    <span className="font-medium">{selectedLoan.lender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Account Type:</span>
                    <span className="font-medium">{selectedLoan.type}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Customer Service:</span>
                    <span className="font-medium">1-800-FINANCE</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Online Portal:</span>
                    <span className="font-medium text-primary cursor-pointer hover:underline">
                      View Account
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Account Status:</span>
                    <Badge variant="secondary" className="text-green-600">Active</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            <Button className="flex-1">Make Payment</Button>
            <Button variant="outline" className="flex-1">Download Statement</Button>
            <Button variant="outline" className="flex-1">Contact Lender</Button>
            <Button variant="outline" className="flex-1">Set Up Alerts</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}