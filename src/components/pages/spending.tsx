import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, ShoppingCart, Car, Home, Utensils, Gamepad2, Calendar, Target, AlertTriangle, Search, Filter } from 'lucide-react';
import { useAppContext } from '../../App';
import { SetBudgetDialog } from '../dialogs/set-budget-dialog';
import { useAlert } from '../ui/notification-system';

const monthlySpending = [
  { month: 'Jan', amount: 3200 },
  { month: 'Feb', amount: 2800 },
  { month: 'Mar', amount: 3400 },
  { month: 'Apr', amount: 2950 },
  { month: 'May', amount: 3100 },
  { month: 'Jun', amount: 3440 },
];

const categoryData = [
  { category: 'Food & Dining', amount: 850, budget: 900, color: '#8884d8', icon: Utensils },
  { category: 'Transportation', amount: 420, budget: 400, color: '#82ca9d', icon: Car },
  { category: 'Shopping', amount: 680, budget: 600, color: '#ffc658', icon: ShoppingCart },
  { category: 'Bills & Utilities', amount: 1200, budget: 1200, color: '#ff7300', icon: Home },
  { category: 'Entertainment', amount: 290, budget: 350, color: '#00C49F', icon: Gamepad2 },
];

const weeklySpending = [
  { week: 'Week 1', amount: 320 },
  { week: 'Week 2', amount: 450 },
  { week: 'Week 3', amount: 380 },
  { week: 'Week 4', amount: 420 },
];

const recentTransactions = [
  { id: '1', merchant: 'Whole Foods Market', category: 'Food & Dining', amount: 89.50, date: '2025-01-08', time: '14:30' },
  { id: '2', merchant: 'Shell Gas Station', category: 'Transportation', amount: 45.20, date: '2025-01-08', time: '09:15' },
  { id: '3', merchant: 'Netflix', category: 'Entertainment', amount: 15.99, date: '2025-01-07', time: '00:01' },
  { id: '4', merchant: 'Amazon', category: 'Shopping', amount: 127.85, date: '2025-01-07', time: '16:22' },
  { id: '5', merchant: 'Starbucks', category: 'Food & Dining', amount: 6.75, date: '2025-01-06', time: '08:45' },
];

const budgetAlerts = [
  { category: 'Shopping', percentage: 113, amount: 680, budget: 600, status: 'exceeded' },
  { category: 'Transportation', percentage: 105, amount: 420, budget: 400, status: 'exceeded' },
  { category: 'Food & Dining', percentage: 94, amount: 850, budget: 900, status: 'warning' },
];

export function Spending() {
  const { searchQuery, selectedTimeframe, currency } = useAppContext();
  const [isBudgetDialogOpen, setIsBudgetDialogOpen] = useState(false);
  const [currentBudgets, setCurrentBudgets] = useState<Record<string, number>>({
    'Food & Dining': 900,
    'Transportation': 400,
    'Shopping': 600,
    'Bills & Utilities': 1200,
    'Entertainment': 350,
  });
  const { showInfo, showSuccess } = useAlert();
  
  const totalSpent = categoryData.reduce((sum, cat) => sum + cat.amount, 0);
  const totalBudget = Object.values(currentBudgets).reduce((sum, budget) => sum + budget, 0);

  const handleViewAllTransactions = () => {
    showInfo(
      'View All Transactions',
      `Your complete transaction history:

• Total transactions: 247
• This month: 32 transactions
• Average per day: $${(totalSpent / 8).toFixed(0)}
• Most frequent category: Food & Dining
• Largest transaction: $1,250 (Electronics)

Filters available:
• By date range
• By category
• By merchant
• By amount

Use the mobile app or web portal for detailed transaction search and analysis.`
    );
  };

  const handleBudgetUpdate = (budgets: Record<string, number>) => {
    setCurrentBudgets(budgets);
    showSuccess('Budget Updated', 'Your budget has been successfully updated and will be applied immediately.');
  };

  // Filter transactions based on search query
  const filteredTransactions = useMemo(() => {
    if (!searchQuery) return recentTransactions;
    return recentTransactions.filter(transaction => 
      transaction.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Get currency symbol
  const getCurrencySymbol = (currency: string) => {
    const symbols = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', CAD: '$', AUD: '$' };
    return symbols[currency as keyof typeof symbols] || '$';
  };

  const currencySymbol = getCurrencySymbol(currency);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Spending Analysis</h1>
          <p className="text-muted-foreground">Track your expenses and manage your budget</p>
          {searchQuery && (
            <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
              Showing results for "{searchQuery}" ({filteredTransactions.length} transactions)
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <Select value={selectedTimeframe}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => setIsBudgetDialogOpen(true)}>Set Budget</Button>
        </div>
      </div>

      {/* Spending Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Spent</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currencySymbol}{totalSpent.toLocaleString()}</div>
            <p className="text-xs text-red-600 mt-1">+8.2% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Budget Remaining</CardTitle>
            <Target className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currencySymbol}{(totalBudget - totalSpent).toLocaleString()}</div>
            <Progress value={(totalSpent / totalBudget) * 100} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((totalSpent / totalBudget) * 100)}% of budget used
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Daily Average</CardTitle>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currencySymbol}{(totalSpent / 8).toFixed(0)}</div>
            <p className="text-xs text-green-600 mt-1">-2.5% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Budget Alerts */}
      {budgetAlerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Budget Alerts
            </CardTitle>
            <CardDescription>Categories that need your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {budgetAlerts.map((alert, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                  <div>
                    <p className="font-medium">{alert.category}</p>
                    <p className="text-sm text-muted-foreground">
                      {currencySymbol}{alert.amount} of {currencySymbol}{alert.budget} budget ({alert.percentage}%)
                    </p>
                  </div>
                  <Badge variant={alert.status === 'exceeded' ? 'destructive' : 'secondary'}>
                    {alert.status === 'exceeded' ? 'Over Budget' : 'Near Limit'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="categories" className="space-y-4">
        <TabsList>
          <TabsTrigger value="categories">By Category</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Spending Distribution</CardTitle>
                <CardDescription>Where your money went this month</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="amount"
                      label={({ category, percent }) => `${category.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${currencySymbol}${value}`, 'Amount']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Category Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Category Breakdown</CardTitle>
                <CardDescription>Budget vs actual spending</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryData.map((category) => {
                    const Icon = category.icon;
                    const percentage = (category.amount / category.budget) * 100;
                    return (
                      <div key={category.category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-8 h-8 rounded-lg flex items-center justify-center" 
                              style={{ backgroundColor: `${category.color}20` }}
                            >
                              <Icon className="w-4 h-4" style={{ color: category.color }} />
                            </div>
                            <span className="font-medium">{category.category}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{currencySymbol}{category.amount}</p>
                            <p className="text-xs text-muted-foreground">of {currencySymbol}{category.budget}</p>
                          </div>
                        </div>
                        <Progress 
                          value={Math.min(percentage, 100)} 
                          className="h-2"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{percentage.toFixed(0)}% of budget</span>
                          <span className={percentage > 100 ? 'text-red-600' : percentage > 90 ? 'text-orange-600' : 'text-green-600'}>
                            {currencySymbol}{(category.budget - category.amount).toFixed(0)} remaining
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Spending Trend</CardTitle>
                <CardDescription>Your spending over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlySpending}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${currencySymbol}${value}`, 'Spending']} />
                    <Line 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={2}
                      dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Weekly Breakdown</CardTitle>
                <CardDescription>This month's weekly spending</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklySpending}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${currencySymbol}${value}`, 'Spending']} />
                    <Bar dataKey="amount" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>
                {searchQuery ? `Filtered transactions (${filteredTransactions.length})` : 'Your latest spending activity'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredTransactions.length === 0 && searchQuery ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No transactions match your search</p>
                  </div>
                ) : (
                  filteredTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                          <ShoppingCart className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{transaction.merchant}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{transaction.date}</span>
                            <span>•</span>
                            <span>{transaction.time}</span>
                            <Badge variant="outline" className="text-xs">
                              {transaction.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-red-600">
                          -{currencySymbol}{transaction.amount.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <Button variant="outline" className="w-full mt-4" onClick={handleViewAllTransactions}>
                View All Transactions
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <SetBudgetDialog 
        open={isBudgetDialogOpen} 
        onOpenChange={setIsBudgetDialogOpen} 
        onBudgetUpdate={handleBudgetUpdate}
      />
    </div>
  );
}