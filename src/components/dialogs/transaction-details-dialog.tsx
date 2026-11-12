import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { useToast, useAlert } from '../ui/notification-system';
import { Receipt, Download, AlertTriangle, MapPin, Clock, CreditCard, Phone } from 'lucide-react';

interface TransactionDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction: {
    id: string;
    date: string;
    description: string;
    amount: number;
    type: string;
    account: string;
  };
}

export function TransactionDetailsDialog({ open, onOpenChange, transaction }: TransactionDetailsDialogProps) {
  const toast = useToast();
  const alert = useAlert();

  // Mock additional transaction details
  const details = {
    merchantName: transaction.description,
    merchantCategory: getCategory(transaction.description),
    location: getLocation(transaction.description),
    time: '2:34 PM',
    authCode: 'AUTH' + Math.random().toString(36).substr(2, 6).toUpperCase(),
    transactionId: 'TXN' + transaction.id.padStart(10, '0'),
    status: 'Completed',
    paymentMethod: transaction.account,
    merchantPhone: getMerchantPhone(transaction.description),
  };

  function getCategory(description: string): string {
    if (description.toLowerCase().includes('grocery')) return 'Groceries';
    if (description.toLowerCase().includes('restaurant')) return 'Dining';
    if (description.toLowerCase().includes('gas') || description.toLowerCase().includes('fuel')) return 'Gas Station';
    if (description.toLowerCase().includes('salary') || description.toLowerCase().includes('deposit')) return 'Income';
    if (description.toLowerCase().includes('electric') || description.toLowerCase().includes('bill')) return 'Utilities';
    if (description.toLowerCase().includes('atm')) return 'ATM';
    if (description.toLowerCase().includes('transfer')) return 'Transfer';
    return 'Other';
  }

  function getLocation(description: string): string {
    if (description.toLowerCase().includes('grocery')) return 'Main Street, Downtown';
    if (description.toLowerCase().includes('restaurant')) return 'Oak Avenue, City Center';
    if (description.toLowerCase().includes('gas')) return 'Highway 101, North Side';
    if (description.toLowerCase().includes('electric')) return 'Online Payment';
    if (description.toLowerCase().includes('atm')) return 'Bank Branch, 5th Street';
    return 'Multiple Locations';
  }

  function getMerchantPhone(description: string): string {
    if (description.toLowerCase().includes('grocery')) return '+1 (555) 123-4567';
    if (description.toLowerCase().includes('restaurant')) return '+1 (555) 234-5678';
    if (description.toLowerCase().includes('gas')) return '+1 (555) 345-6789';
    return 'N/A';
  }

  const handleDownloadReceipt = () => {
    toast.success('Receipt Downloaded', 'Transaction receipt has been saved to your downloads folder.');
  };

  const handleDispute = () => {
    alert.showConfirm(
      'Dispute Transaction',
      `Are you sure you want to dispute this transaction for $${Math.abs(transaction.amount).toFixed(2)}? This will start an investigation process that may take 5-10 business days.`,
      () => {
        toast.success('Dispute Filed', 'Your dispute has been submitted. You will receive updates via email and SMS. Provisional credit may be issued within 2 business days.');
        onOpenChange(false);
      }
    );
  };

  const handleReportFraud = () => {
    alert.showConfirm(
      'Report Fraudulent Transaction',
      'Report this transaction as fraudulent? This will immediately block your card and start a fraud investigation.',
      () => {
        toast.success('Fraud Reported', 'Your card has been blocked for security. A new card will be expedited to you and you will be contacted by our fraud team within 24 hours.');
        onOpenChange(false);
      }
    );
  };

  const isDebit = transaction.type === 'debit' || transaction.amount < 0;
  const isCredit = transaction.type === 'credit' || transaction.amount > 0;
  const isTransfer = transaction.type === 'transfer';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Transaction Details
          </DialogTitle>
          <DialogDescription>
            Review transaction information and available actions
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{details.merchantName}</CardTitle>
                <Badge 
                  variant={
                    isCredit ? 'default' : 
                    isDebit ? 'destructive' : 
                    'secondary'
                  }
                >
                  {details.status}
                </Badge>
              </div>
              <CardDescription>{details.merchantCategory}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className={`text-3xl font-bold ${
                  isCredit ? 'text-green-600' : 
                  isDebit ? 'text-red-600' : 
                  'text-blue-600'
                }`}>
                  {isCredit ? '+' : isDebit ? '-' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {transaction.date} at {details.time}
                </p>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground">{details.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Time</p>
                      <p className="text-muted-foreground">{details.time}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CreditCard className="w-4 h-4 mt-0.5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Payment Method</p>
                      <p className="text-muted-foreground">{details.paymentMethod}</p>
                    </div>
                  </div>
                  
                  {details.merchantPhone !== 'N/A' && (
                    <div className="flex items-start gap-2">
                      <Phone className="w-4 h-4 mt-0.5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Merchant</p>
                        <p className="text-muted-foreground">{details.merchantPhone}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Transaction ID</span>
                  <span className="font-mono">{details.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Authorization Code</span>
                  <span className="font-mono">{details.authCode}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              onClick={handleDownloadReceipt}
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Receipt
            </Button>
            
            {isDebit && (
              <Button 
                variant="outline" 
                onClick={handleDispute}
                className="flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4" />
                Dispute
              </Button>
            )}
            
            {isDebit && (
              <Button 
                variant="destructive" 
                onClick={handleReportFraud}
                className="col-span-2 flex items-center gap-2"
                size="sm"
              >
                <AlertTriangle className="w-4 h-4" />
                Report as Fraudulent
              </Button>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}