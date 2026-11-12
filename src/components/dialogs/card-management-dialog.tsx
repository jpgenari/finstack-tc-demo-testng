import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { useState } from 'react';
import { useToast, useAlert } from '../ui/notification-system';
import { CreditCard, Shield, Eye, EyeOff, Lock, Unlock, AlertTriangle, Settings, Download } from 'lucide-react';

interface CardManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  card: {
    id: string;
    name: string;
    type: string;
    number: string;
    balance: number;
    limit?: number;
    status: string;
    expiryDate: string;
  };
}

export function CardManagementDialog({ open, onOpenChange, card }: CardManagementDialogProps) {
  const toast = useToast();
  const alert = useAlert();
  const [showFullNumber, setShowFullNumber] = useState(false);
  const [cardFrozen, setCardFrozen] = useState(false);
  const [contactlessEnabled, setContactlessEnabled] = useState(true);
  const [onlineTransactions, setOnlineTransactions] = useState(true);
  const [internationalTransactions, setInternationalTransactions] = useState(false);
  const [atmWithdrawals, setAtmWithdrawals] = useState(true);
  const [dailyLimit, setDailyLimit] = useState('1000');
  const [loading, setLoading] = useState(false);

  const fullCardNumber = '4532 1234 5678 ' + card.number.slice(-4);

  const handleFreezeCard = () => {
    const action = cardFrozen ? 'unfreeze' : 'freeze';
    alert.showConfirm(
      `${action.charAt(0).toUpperCase() + action.slice(1)} Card`,
      `Are you sure you want to ${action} your ${card.name}? ${cardFrozen ? 'This will restore all card functions.' : 'This will temporarily disable all transactions.'}`,
      () => {
        setCardFrozen(!cardFrozen);
        toast.success(
          `Card ${cardFrozen ? 'Unfrozen' : 'Frozen'}`, 
          `Your ${card.name} has been ${cardFrozen ? 'unfrozen and is now active' : 'frozen for security'}.`
        );
      }
    );
  };

  const handleReplaceCard = () => {
    alert.showConfirm(
      'Replace Card',
      'Request a replacement card? Your current card will be deactivated once the new card is issued. The new card will arrive in 5-7 business days.',
      () => {
        toast.success('Replacement Requested', 'Your new card has been ordered and will arrive in 5-7 business days. You will receive tracking information via email.');
        onOpenChange(false);
      }
    );
  };

  const handleReportLost = () => {
    alert.showConfirm(
      'Report Lost/Stolen Card',
      'Report your card as lost or stolen? This will immediately deactivate the card and a replacement will be expedited to you.',
      () => {
        toast.success('Card Reported', 'Your card has been deactivated for security. A replacement card will be expedited to you within 2-3 business days.');
        onOpenChange(false);
      }
    );
  };

  const handleSaveSettings = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Settings Updated', 'Your card settings have been saved successfully.');
    setLoading(false);
  };

  const handleDownloadStatement = () => {
    toast.success('Download Started', 'Your card statement is being prepared and will be downloaded shortly.');
  };

  const utilization = card.limit ? (card.balance / card.limit) * 100 : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Manage {card.name}
          </DialogTitle>
          <DialogDescription>
            Control your card settings, view details, and manage security options.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="controls">Controls</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="statements">Statements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {card.name}
                      <Badge variant={card.status === 'Active' ? 'default' : 'secondary'}>
                        {cardFrozen ? 'Frozen' : card.status}
                      </Badge>
                    </CardTitle>
                    <CardDescription>{card.type} Card</CardDescription>
                  </div>
                  <CreditCard className="w-8 h-8 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Card Number</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono">
                        {showFullNumber ? fullCardNumber : card.number}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowFullNumber(!showFullNumber)}
                      >
                        {showFullNumber ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label>Expires</Label>
                    <p className="font-mono mt-1">{card.expiryDate}</p>
                  </div>
                </div>

                <div>
                  <Label>
                    {card.type === 'Credit' ? 'Current Balance' : 'Available Balance'}
                  </Label>
                  <p className="text-2xl font-bold mt-1">
                    ${card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                {card.type === 'Credit' && card.limit && (
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Credit Utilization</span>
                      <span>{Math.round(utilization)}%</span>
                    </div>
                    <Progress value={utilization} />
                    <p className="text-xs text-muted-foreground mt-1">
                      ${card.balance.toLocaleString()} of ${card.limit.toLocaleString()} limit
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant={cardFrozen ? "default" : "destructive"} 
                onClick={handleFreezeCard}
                className="flex items-center gap-2"
              >
                {cardFrozen ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                {cardFrozen ? 'Unfreeze Card' : 'Freeze Card'}
              </Button>
              <Button variant="outline" onClick={handleReplaceCard}>
                Replace Card
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="controls" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Contactless Payments</Label>
                  <p className="text-sm text-muted-foreground">
                    Enable tap-to-pay functionality
                  </p>
                </div>
                <Switch
                  checked={contactlessEnabled}
                  onCheckedChange={setContactlessEnabled}
                  disabled={cardFrozen}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Online Transactions</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow online and e-commerce purchases
                  </p>
                </div>
                <Switch
                  checked={onlineTransactions}
                  onCheckedChange={setOnlineTransactions}
                  disabled={cardFrozen}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>International Transactions</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow purchases outside your home country
                  </p>
                </div>
                <Switch
                  checked={internationalTransactions}
                  onCheckedChange={setInternationalTransactions}
                  disabled={cardFrozen}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>ATM Withdrawals</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow cash withdrawals from ATMs
                  </p>
                </div>
                <Switch
                  checked={atmWithdrawals}
                  onCheckedChange={setAtmWithdrawals}
                  disabled={cardFrozen}
                />
              </div>

              <div>
                <Label htmlFor="dailyLimit">Daily Spending Limit ($)</Label>
                <Input
                  id="dailyLimit"
                  type="number"
                  value={dailyLimit}
                  onChange={(e) => setDailyLimit(e.target.value)}
                  placeholder="1000"
                  disabled={cardFrozen}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Set a daily limit for all card transactions
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Security Settings
                </CardTitle>
                <CardDescription>
                  Protect your card with advanced security features
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Transaction Alerts</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex justify-between items-center">
                  <span>SMS Notifications</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex justify-between items-center">
                  <span>Purchase Verification</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex justify-between items-center">
                  <span>Fraud Monitoring</span>
                  <Switch defaultChecked disabled />
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-800 dark:text-red-200">
                  <AlertTriangle className="w-4 h-4" />
                  Emergency Actions
                </CardTitle>
                <CardDescription className="text-red-700 dark:text-red-300">
                  Use these options if your card is lost or stolen
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="destructive" 
                  className="w-full"
                  onClick={handleReportLost}
                >
                  Report Lost or Stolen
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="statements" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Card Statements</CardTitle>
                <CardDescription>
                  Download and manage your card statements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="outline" 
                    onClick={handleDownloadStatement}
                    className="flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Current Month
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleDownloadStatement}
                    className="flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Last Month
                  </Button>
                </div>
                
                <div>
                  <Label>Statement Period</Label>
                  <Select defaultValue="monthly">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Statements</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive statements via email
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={handleSaveSettings} disabled={loading}>
            {loading ? 'Saving...' : 'Save Settings'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}