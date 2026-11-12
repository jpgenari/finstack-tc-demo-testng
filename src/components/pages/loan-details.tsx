import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { useAlert } from '../ui/notification-system';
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
  GraduationCap,
  ArrowLeft,
  Download,
  Phone,
  Bell,
  ExternalLink
} from 'lucide-react';

// Mock loan data - in a real app, this would come from an API
const mockLoans = {
  '1': {
    id: '1',
    type: 'Home Loan',
    lender: 'FinStack',
    icon: Home,
    currentBalance: 285000,
    originalAmount: 350000,
    monthlyPayment: 1850,
    interestRate: 6.25,
    term: 30,
    remainingTerm: 22.5,
    nextPayment: '2024-10-15',
    status: 'Current'
  },
  '2': {
    id: '2',
    type: 'Auto Loan',
    lender: 'First National Bank',
    icon: Car,
    currentBalance: 18500,
    originalAmount: 32000,
    monthlyPayment: 485,
    interestRate: 4.2,
    term: 6,
    remainingTerm: 3.2,
    nextPayment: '2024-10-12',
    status: 'Current'
  },
  '3': {
    id: '3',
    type: 'Personal Loan',
    lender: 'Credit Union Plus',
    icon: CreditCard,
    currentBalance: 8200,
    originalAmount: 15000,
    monthlyPayment: 320,
    interestRate: 8.9,
    term: 5,
    remainingTerm: 2.8,
    nextPayment: '2024-10-20',
    status: 'Current'
  },
  '4': {
    id: '4',
    type: 'Student Loan',
    lender: 'Education Finance Corp',
    icon: GraduationCap,
    currentBalance: 42000,
    originalAmount: 55000,
    monthlyPayment: 275,
    interestRate: 5.5,
    term: 10,
    remainingTerm: 8.2,
    nextPayment: '2024-10-18',
    status: 'Current'
  }
};

export function LoanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showInfo, showError } = useAlert();
  
  const selectedLoan = id ? mockLoans[id as keyof typeof mockLoans] : null;

  if (!selectedLoan) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Loan Not Found</h1>
          <p className="text-slate-600 dark:text-slate-300 mb-6">The requested loan could not be found.</p>
          <Button onClick={() => navigate('/loans')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Loans
          </Button>
        </div>
      </div>
    );
  }

  const Icon = selectedLoan.icon;
  const payoffPercentage = ((selectedLoan.originalAmount - selectedLoan.currentBalance) / selectedLoan.originalAmount) * 100;
  const remainingInterest = Math.round((selectedLoan.monthlyPayment * selectedLoan.remainingTerm * 12) - selectedLoan.currentBalance);

  const handleMakePayment = () => {
    showInfo('Make Payment', 'Redirecting to payment portal...');
    // In a real app, this would redirect to a payment page or open a payment dialog
  };

  const handleDownloadStatement = () => {
    showSuccess('Download Started', 'Your loan statement is being downloaded...');
    // In a real app, this would trigger a file download
  };

  const handleContactLender = () => {
    showInfo('Contact Lender', 'Opening contact information...');
    // In a real app, this would open contact details or start a call
  };

  const handleSetupAlerts = () => {
    showSuccess('Alerts Setup', 'Payment alerts have been configured for this loan.');
    // In a real app, this would open an alerts configuration dialog
  };

  const handleViewOnlinePortal = () => {
    showInfo('External Portal', 'Opening lender online portal...');
    // In a real app, this would open the lender's website
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => navigate('/loans')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Loans
        </Button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedLoan.type} Details</h1>
            <p className="text-slate-600 dark:text-slate-300">{selectedLoan.lender}</p>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${selectedLoan.currentBalance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              of ${selectedLoan.originalAmount.toLocaleString()} original
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Payment</CardTitle>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${selectedLoan.monthlyPayment.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">Auto-pay enabled</p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Interest Rate</CardTitle>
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

        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining Term</CardTitle>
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
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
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
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Paid</p>
              <p className="text-lg font-bold">${(selectedLoan.originalAmount - selectedLoan.currentBalance).toLocaleString()}</p>
            </div>
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Est. Total Interest</p>
              <p className="text-lg font-bold">${remainingInterest.toLocaleString()}</p>
            </div>
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Payoff Date</p>
              <p className="text-lg font-bold">
                {new Date(new Date().getFullYear() + Math.floor(selectedLoan.remainingTerm), new Date().getMonth()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button onClick={handleMakePayment} className="h-12">
          <DollarSign className="w-4 h-4 mr-2" />
          Make Payment
        </Button>
        <Button variant="outline" onClick={handleDownloadStatement} className="h-12">
          <Download className="w-4 h-4 mr-2" />
          Download Statement
        </Button>
        <Button variant="outline" onClick={handleContactLender} className="h-12">
          <Phone className="w-4 h-4 mr-2" />
          Contact Lender
        </Button>
        <Button variant="outline" onClick={handleSetupAlerts} className="h-12">
          <Bell className="w-4 h-4 mr-2" />
          Set Up Alerts
        </Button>
      </div>

      {/* Detailed Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Loan Details */}
        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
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
        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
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
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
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
                <Button 
                  variant="link" 
                  className="p-0 h-auto font-medium text-primary hover:underline"
                  onClick={handleViewOnlinePortal}
                >
                  View Account
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Account Status:</span>
                <Badge variant="secondary" className="text-green-600">Active</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}