import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { CreditCard, Eye, EyeOff, Download, Send, Plus, MoreHorizontal, Settings, Filter, Search, Calendar } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TransferDialog } from '../dialogs/transfer-dialog';
import { AccountSettingsDialog } from '../dialogs/account-settings-dialog';
import { CardManagementDialog } from '../dialogs/card-management-dialog';
import { TransactionDetailsDialog } from '../dialogs/transaction-details-dialog';
import { useToast } from '../ui/notification-system';

const accounts = [
  {
    id: '1',
    name: 'Main Checking',
    type: 'Checking',
    balance: 12450.75,
    accountNumber: '****1234',
    status: 'Active',
    interestRate: 0.5,
  },
  {
    id: '2',
    name: 'High-Yield Savings',
    type: 'Savings',
    balance: 45230.50,
    accountNumber: '****5678',
    status: 'Active',
    interestRate: 2.1,
  },
  {
    id: '3',
    name: 'Emergency Fund',
    type: 'Savings',
    balance: 15000.00,
    accountNumber: '****9012',
    status: 'Active',
    interestRate: 1.8,
  },
];

const cards = [
  {
    id: '1',
    name: 'Platinum Rewards',
    type: 'Credit',
    number: '****5432',
    balance: 2340.50,
    limit: 15000,
    status: 'Active',
    expiryDate: '12/26',
  },
  {
    id: '2',
    name: 'Cashback Plus',
    type: 'Credit',
    number: '****8765',
    balance: 850.25,
    limit: 10000,
    status: 'Active',
    expiryDate: '08/27',
  },
  {
    id: '3',
    name: 'Debit Card',
    type: 'Debit',
    number: '****1234',
    balance: 12450.75,
    status: 'Active',
    expiryDate: '03/28',
  },
];

const transactions = [
  { id: '1', date: '2025-01-08', description: 'Salary Deposit', amount: 5500.00, type: 'credit', account: 'Main Checking' },
  { id: '2', date: '2025-01-07', description: 'Grocery Store Purchase', amount: -85.50, type: 'debit', account: 'Platinum Rewards' },
  { id: '3', date: '2025-01-07', description: 'Electric Bill Payment', amount: -120.00, type: 'debit', account: 'Main Checking' },
  { id: '4', date: '2025-01-06', description: 'Online Transfer', amount: 1000.00, type: 'transfer', account: 'High-Yield Savings' },
  { id: '5', date: '2025-01-05', description: 'Restaurant Payment', amount: -75.25, type: 'debit', account: 'Cashback Plus' },
  { id: '6', date: '2025-01-05', description: 'ATM Withdrawal', amount: -200.00, type: 'debit', account: 'Main Checking' },
  { id: '7', date: '2025-01-04', description: 'Interest Payment', amount: 45.30, type: 'credit', account: 'High-Yield Savings' },
  { id: '8', date: '2025-01-03', description: 'Gas Station', amount: -55.75, type: 'debit', account: 'Debit Card' },
];

export function AccountDetails() {
  const toast = useToast();
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);
  const [showTransfer, setShowTransfer] = useState(false);
  const [showAccountSettings, setShowAccountSettings] = useState(false);
  const [showCardManagement, setShowCardManagement] = useState(false);
  const [showTransactionDetails, setShowTransactionDetails] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<any>(null);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [transactionFilter, setTransactionFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState('30d');

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  const handleAccountSettings = (account: any) => {
    setSelectedAccount(account);
    setShowAccountSettings(true);
  };

  const handleCardManagement = (card: any) => {
    setSelectedCard(card);
    setShowCardManagement(true);
  };

  const handleTransactionClick = (transaction: any) => {
    setSelectedTransaction(transaction);
    setShowTransactionDetails(true);
  };

  const handleDownloadStatements = () => {
    toast.success('Download Started', 'Your account statements are being prepared and will be downloaded shortly.');
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesFilter = transactionFilter === 'all' || transaction.type === transactionFilter;
    const matchesSearch = transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transaction.account.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1>Account Details</h1>
        <p className="text-muted-foreground">Manage your accounts and view transaction history</p>
      </div>

      {/* Account Summary */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Total Balance</CardTitle>
              <CardDescription>Across all your accounts</CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowBalance(!showBalance)}
            >
              {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="text-3xl font-bold">
              {showBalance ? `${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => setShowTransfer(true)}>
                <Send className="w-4 h-4 mr-2" />
                Transfer
              </Button>
              <Button size="sm" variant="outline" onClick={handleDownloadStatements}>
                <Download className="w-4 h-4 mr-2" />
                Statements
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="accounts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="accounts">Bank Accounts</TabsTrigger>
          <TabsTrigger value="cards">Cards</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accounts.map((account) => (
              <Card key={account.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{account.name}</CardTitle>
                    <Badge variant={account.status === 'Active' ? 'default' : 'secondary'}>
                      {account.status}
                    </Badge>
                  </div>
                  <CardDescription>{account.type} • {account.accountNumber}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Balance</p>
                    <p className="text-2xl font-bold">
                      {showBalance ? `$${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Interest Rate</p>
                    <p className="text-sm font-medium">{account.interestRate}% APY</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" onClick={() => setShowTransfer(true)}>
                      <Send className="w-4 h-4 mr-2" />
                      Transfer
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleAccountSettings(account)}>
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cards" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((card) => (
              <Card key={card.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{card.name}</CardTitle>
                    <CreditCard className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <CardDescription>{card.type} Card • {card.number}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {card.type === 'Credit' ? 'Current Balance' : 'Available Balance'}
                    </p>
                    <p className="text-2xl font-bold">
                      {showBalance ? `$${card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
                    </p>
                  </div>
                  
                  {card.type === 'Credit' && card.limit && (
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Credit Utilization</span>
                        <span>{Math.round((card.balance / card.limit) * 100)}%</span>
                      </div>
                      <Progress value={(card.balance / card.limit) * 100} />
                      <p className="text-xs text-muted-foreground mt-1">
                        ${card.balance.toLocaleString()} of ${card.limit.toLocaleString()} limit
                      </p>
                    </div>
                  )}
                  
                  <div>
                    <p className="text-sm text-muted-foreground">Expires</p>
                    <p className="text-sm font-medium">{card.expiryDate}</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" onClick={() => handleCardManagement(card)}>Manage</Button>
                    <Button size="sm" variant="outline" onClick={() => handleCardManagement(card)}>
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Transaction History</CardTitle>
                  <CardDescription>View and manage your transaction history</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleDownloadStatements}>
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
              
              {/* Transaction Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search transactions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={transactionFilter} onValueChange={setTransactionFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="credit">Credits</SelectItem>
                      <SelectItem value="debit">Debits</SelectItem>
                      <SelectItem value="transfer">Transfers</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7d">Last 7 days</SelectItem>
                      <SelectItem value="30d">Last 30 days</SelectItem>
                      <SelectItem value="90d">Last 90 days</SelectItem>
                      <SelectItem value="1y">Last year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredTransactions.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No transactions found matching your criteria.</p>
                  </div>
                ) : (
                  filteredTransactions.map((transaction) => (
                    <div 
                      key={transaction.id} 
                      className="flex items-center justify-between py-3 px-3 border border-transparent rounded-lg hover:border-border hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => handleTransactionClick(transaction)}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-2 h-2 rounded-full ${
                          transaction.type === 'credit' ? 'bg-green-500' : 
                          transaction.type === 'debit' ? 'bg-red-500' : 'bg-blue-500'
                        }`} />
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {transaction.date} • {transaction.account}
                          </p>
                        </div>
                      </div>
                      <div className={`text-right ${
                        transaction.type === 'credit' ? 'text-green-600' : 
                        transaction.type === 'debit' ? 'text-red-600' : 'text-blue-600'
                      }`}>
                        <p className="font-medium">
                          {transaction.type === 'credit' ? '+' : transaction.type === 'transfer' ? '' : ''}
                          ${Math.abs(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {transaction.type}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {filteredTransactions.length > 0 && (
                <div className="flex justify-center mt-6">
                  <Button 
                    variant="outline" 
                    onClick={() => toast.info('Load More', 'Loading more transactions...')}
                  >
                    Load More Transactions
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <TransferDialog 
        open={showTransfer} 
        onOpenChange={setShowTransfer} 
      />
      {selectedAccount && (
        <AccountSettingsDialog 
          open={showAccountSettings} 
          onOpenChange={setShowAccountSettings}
          account={selectedAccount}
        />
      )}
      {selectedCard && (
        <CardManagementDialog 
          open={showCardManagement} 
          onOpenChange={setShowCardManagement}
          card={selectedCard}
        />
      )}
      {selectedTransaction && (
        <TransactionDetailsDialog 
          open={showTransactionDetails} 
          onOpenChange={setShowTransactionDetails}
          transaction={selectedTransaction}
        />
      )}
    </div>
  );
}