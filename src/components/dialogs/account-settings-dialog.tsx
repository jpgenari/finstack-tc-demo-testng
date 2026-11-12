import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { useState } from 'react';
import { useToast, useAlert } from '../ui/notification-system';
import { Settings, Bell, Shield, CreditCard, AlertTriangle } from 'lucide-react';

interface AccountSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  account: {
    id: string;
    name: string;
    type: string;
    balance: number;
    accountNumber: string;
    status: string;
    interestRate: number;
  };
}

export function AccountSettingsDialog({ open, onOpenChange, account }: AccountSettingsDialogProps) {
  const toast = useToast();
  const alert = useAlert();
  const [accountName, setAccountName] = useState(account.name);
  const [lowBalanceAlert, setLowBalanceAlert] = useState(true);
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [monthlyStatements, setMonthlyStatements] = useState(true);
  const [autoSavings, setAutoSavings] = useState(false);
  const [overdraftProtection, setOverdraftProtection] = useState(true);
  const [alertThreshold, setAlertThreshold] = useState('100');
  const [autoSavingsAmount, setAutoSavingsAmount] = useState('50');
  const [loading, setLoading] = useState(false);

  const handleSaveSettings = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Settings Updated', 'Your account settings have been saved successfully.');
    setLoading(false);
    onOpenChange(false);
  };

  const handleCloseAccount = () => {
    alert.showConfirm(
      'Close Account',
      `Are you sure you want to close ${account.name}? This action cannot be undone. You must have a zero balance before closing the account.`,
      () => {
        if (account.balance > 0) {
          alert.showError(
            'Cannot Close Account',
            'This account has a remaining balance. Please transfer all funds before closing the account.'
          );
        } else {
          toast.success('Account Closure Requested', 'Your account closure request has been submitted and will be processed within 2-3 business days.');
          onOpenChange(false);
        }
      }
    );
  };

  const handleFreezeAccount = () => {
    alert.showConfirm(
      'Freeze Account',
      'Freezing your account will prevent all transactions until you unfreeze it. Are you sure you want to continue?',
      () => {
        toast.success('Account Frozen', 'Your account has been temporarily frozen. You can unfreeze it anytime from this settings panel.');
        onOpenChange(false);
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Account Settings - {account.name}
          </DialogTitle>
          <DialogDescription>
            Manage your account preferences, notifications, and security settings.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="accountName">Account Nickname</Label>
                <Input
                  id="accountName"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="Enter a custom name for this account"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Auto-Savings Transfer</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically transfer money to savings
                  </p>
                </div>
                <Switch
                  checked={autoSavings}
                  onCheckedChange={setAutoSavings}
                />
              </div>

              {autoSavings && (
                <div>
                  <Label htmlFor="autoSavingsAmount">Monthly Transfer Amount ($)</Label>
                  <Input
                    id="autoSavingsAmount"
                    type="number"
                    value={autoSavingsAmount}
                    onChange={(e) => setAutoSavingsAmount(e.target.value)}
                    placeholder="50"
                  />
                </div>
              )}

              {account.type === 'Checking' && (
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Overdraft Protection</Label>
                    <p className="text-sm text-muted-foreground">
                      Prevent overdraft fees by linking to savings
                    </p>
                  </div>
                  <Switch
                    checked={overdraftProtection}
                    onCheckedChange={setOverdraftProtection}
                  />
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Low Balance Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified when balance drops below threshold
                  </p>
                </div>
                <Switch
                  checked={lowBalanceAlert}
                  onCheckedChange={setLowBalanceAlert}
                />
              </div>

              {lowBalanceAlert && (
                <div>
                  <Label htmlFor="alertThreshold">Alert Threshold ($)</Label>
                  <Input
                    id="alertThreshold"
                    type="number"
                    value={alertThreshold}
                    onChange={(e) => setAlertThreshold(e.target.value)}
                    placeholder="100"
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Transaction Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified for all transactions over $500
                  </p>
                </div>
                <Switch
                  checked={transactionAlerts}
                  onCheckedChange={setTransactionAlerts}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Monthly Statements</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive email statements every month
                  </p>
                </div>
                <Switch
                  checked={monthlyStatements}
                  onCheckedChange={setMonthlyStatements}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Account Security
                  </CardTitle>
                  <CardDescription>
                    Current security status: Active
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Two-Factor Authentication</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex justify-between items-center">
                    <span>SMS Alerts for Logins</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Email Alerts for Changes</span>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>

              <Button 
                variant="outline" 
                className="w-full" 
                onClick={() => toast.info('Security Review', 'A comprehensive security review will be conducted within 24 hours.')}
              >
                Request Security Review
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-4">
            <div className="space-y-4">
              <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200">
                    <AlertTriangle className="w-4 h-4" />
                    Advanced Options
                  </CardTitle>
                  <CardDescription className="text-yellow-700 dark:text-yellow-300">
                    These actions are permanent and cannot be undone.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full border-orange-300 text-orange-700 hover:bg-orange-50 dark:border-orange-700 dark:text-orange-300 dark:hover:bg-orange-950"
                    onClick={handleFreezeAccount}
                  >
                    Freeze Account Temporarily
                  </Button>
                  <Button 
                    variant="destructive" 
                    className="w-full"
                    onClick={handleCloseAccount}
                  >
                    Close Account Permanently
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSaveSettings} disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}