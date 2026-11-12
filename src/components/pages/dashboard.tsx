import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, CreditCard, Shield, Target, ArrowUpRight, ArrowDownRight, Eye, EyeOff, Plus, Send, Smartphone, Wallet, Calendar, Filter } from 'lucide-react';
import { useAppContext } from '../../App';
import { AddTransactionDialog } from '../dialogs/add-transaction-dialog';
import { SendMoneyDialog } from '../dialogs/send-money-dialog';
import { SetBudgetDialog } from '../dialogs/set-budget-dialog';
import { useNavigate } from 'react-router-dom';

const balanceData = [
  { month: 'Jan', balance: 45000 },
  { month: 'Feb', balance: 48000 },
  { month: 'Mar', balance: 46500 },
  { month: 'Apr', balance: 52000 },
  { month: 'May', balance: 55000 },
  { month: 'Jun', balance: 58500 },
];

const spendingData = [
  { category: 'Food', amount: 850, color: '#8884d8' },
  { category: 'Transport', amount: 420, color: '#82ca9d' },
  { category: 'Shopping', amount: 680, color: '#ffc658' },
  { category: 'Bills', amount: 1200, color: '#ff7300' },
  { category: 'Entertainment', amount: 290, color: '#00C49F' },
];

const transactions = [
  { id: 1, description: 'Salary Deposit', amount: 5500, type: 'credit', date: '2025-01-08' },
  { id: 2, description: 'Grocery Store', amount: -85.50, type: 'debit', date: '2025-01-07' },
  { id: 3, description: 'Electric Bill', amount: -120.00, type: 'debit', date: '2025-01-06' },
  { id: 4, description: 'Investment Return', amount: 450.00, type: 'credit', date: '2025-01-05' },
  { id: 5, description: 'Restaurant', amount: -75.25, type: 'debit', date: '2025-01-04' },
];

interface DashboardProps {
  user: any;
}

export function Dashboard({ user }: DashboardProps) {
  const { searchQuery, selectedTimeframe, setSelectedTimeframe, currency } = useAppContext();
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [showAddTransaction, setShowAddTransaction] = useState(false);
  const [showSendMoney, setShowSendMoney] = useState(false);
  const [showSetBudget, setShowSetBudget] = useState(false);
  const navigate = useNavigate();

  // Filter transactions based on search query
  const filteredTransactions = useMemo(() => {
    if (!searchQuery) return transactions;
    return transactions.filter(transaction => 
      transaction.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Get timeframe display data
  const getTimeframeData = (timeframe: string) => {
    const data = {
      '7d': { period: 'Last 7 days', change: '+2.4%', isPositive: true },
      '30d': { period: 'Last 30 days', change: '+5.2%', isPositive: true },
      '90d': { period: 'Last 3 months', change: '+12.8%', isPositive: true },
      '1y': { period: 'Last year', change: '+18.3%', isPositive: true }
    };
    return data[timeframe as keyof typeof data] || data['7d'];
  };

  const timeframeData = getTimeframeData(selectedTimeframe);

  // Get currency symbol
  const getCurrencySymbol = (currency: string) => {
    const symbols = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', CAD: '$', AUD: '$' };
    return symbols[currency as keyof typeof symbols] || '$';
  };

  const currencySymbol = getCurrencySymbol(currency);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Good morning, {user?.name?.split(' ')[0] || 'John'}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mt-1">
            Let's manage your finances with confidence
          </p>
          {searchQuery && (
            <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
              Showing results for "{searchQuery}"
            </p>
          )}
        </div>
        
        {/* Timeframe Selector */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-500" />
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-40 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 3 months</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex gap-3">
            <Button 
              className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 shadow-sm"
              onClick={() => setShowAddTransaction(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Transaction
            </Button>
            <Button 
              variant="outline" 
              className="border-slate-200/60 hover:bg-slate-50 dark:border-slate-700/60 dark:hover:bg-slate-800"
              onClick={() => setShowSendMoney(true)}
            >
              <Send className="w-4 h-4 mr-2" />
              Send Money
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">Total Balance</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setBalanceVisible(!balanceVisible)}
                  className="p-0 h-auto text-xs text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  {balanceVisible ? <Eye className="w-4 h-4 mr-1" /> : <EyeOff className="w-4 h-4 mr-1" />}
                  {balanceVisible ? 'Visible' : 'Hidden'}
                </Button>
              </div>
            </div>
            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center">
              <Wallet className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </div>
          </CardHeader>
          <CardContent>
            <div data-testid="total-balance" className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {balanceVisible ? `${currencySymbol}58,540.32` : '••••••••'}
            </div>
            <div className="flex items-center gap-2">
              <div className={`flex items-center text-sm px-2 py-1 rounded-full ${
                timeframeData.isPositive 
                  ? 'text-emerald-600 bg-emerald-100/80 dark:bg-emerald-950/50'
                  : 'text-red-600 bg-red-100/80 dark:bg-red-950/50'
              }`}>
                {timeframeData.isPositive ? (
                  <TrendingUp className="w-3 h-3 mr-1" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-1" />
                )}
                {timeframeData.change}
              </div>
              <span className="text-sm text-slate-500 dark:text-slate-400">{timeframeData.period.toLowerCase()}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">Monthly Spending</CardTitle>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">January 2025</div>
            </div>
            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{currencySymbol}3,440.75</div>
            <div className="flex items-center gap-2">
              <div className="flex items-center text-sm text-orange-600 bg-orange-100/80 dark:bg-orange-950/50 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 mr-1" />
                +8.2%
              </div>
              <span className="text-sm text-slate-500 dark:text-slate-400">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">Savings Goal</CardTitle>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Emergency Fund</div>
            </div>
            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center">
              <Target className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-3">78%</div>
            <Progress value={78} className="h-2 mb-2 bg-slate-100 dark:bg-slate-800" />
            <p className="text-sm text-slate-600 dark:text-slate-400">{currencySymbol}7,800 of {currencySymbol}10,000 target</p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">Insurance</CardTitle>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Total Coverage</div>
            </div>
            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{currencySymbol}250K</div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-slate-600 dark:text-slate-300">Health</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-slate-600 dark:text-slate-300">Auto</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-slate-600 dark:text-slate-300">Home</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Balance Trend Chart - Takes 2 columns */}
        <Card className="xl:col-span-2 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">Balance Overview</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400">Your account balance over time</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-xs border-slate-200/60 dark:border-slate-700/60">6M</Button>
                <Button variant="outline" size="sm" className="text-xs bg-slate-100 text-slate-900 border-slate-200 dark:bg-slate-800 dark:text-white dark:border-slate-700">1Y</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={balanceData}>
                <defs>
                  <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  tickLine={{ stroke: '#e2e8f0' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  tickLine={{ stroke: '#e2e8f0' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickFormatter={(value) => `${currencySymbol}${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  formatter={(value: any) => [`${currencySymbol}${value.toLocaleString()}`, 'Balance']}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#balanceGradient)"
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2, fill: 'white' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">Recent Activity</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400">
                  {searchQuery ? `Filtered transactions (${filteredTransactions.length})` : 'Latest transactions'}
                </CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/80">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredTransactions.length === 0 && searchQuery ? (
                <div className="text-center py-8">
                  <p className="text-slate-500 dark:text-slate-400">No transactions match your search</p>
                </div>
              ) : (
                filteredTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50/80 dark:hover:bg-slate-800/80 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                        transaction.type === 'credit' 
                          ? 'bg-emerald-100/80 dark:bg-emerald-950/50' 
                          : 'bg-red-100/80 dark:bg-red-950/50'
                      }`}>
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight className="w-5 h-5 text-green-600 dark:text-green-400" />
                        ) : (
                          <ArrowDownRight className="w-5 h-5 text-red-600 dark:text-red-400" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{transaction.description}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${
                        transaction.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        {transaction.type === 'credit' ? '+' : '-'}{currencySymbol}{Math.abs(transaction.amount).toFixed(2)}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {transaction.type === 'credit' ? 'Received' : 'Spent'}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Spending Analysis & Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Spending Analysis - Takes 3 columns */}
        <Card className="xl:col-span-3 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">Spending Analysis</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400">January 2025 breakdown by category</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-xs border-slate-200/60 dark:border-slate-700/60">This Month</Button>
                <Button variant="outline" size="sm" className="text-xs bg-slate-100 text-slate-900 border-slate-200 dark:bg-slate-800 dark:text-white dark:border-slate-700">Last 30 Days</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="flex justify-center">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={spendingData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="amount"
                    >
                      {spendingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                      formatter={(value: any) => [`${currencySymbol}${value}`, 'Amount']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-6">
                {spendingData.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <span className="font-medium text-slate-900 dark:text-white">{category.category}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-semibold text-slate-900 dark:text-white">{currencySymbol}{category.amount}</span>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {((category.amount / spendingData.reduce((sum, cat) => sum + cat.amount, 0)) * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full justify-start bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900"
              onClick={() => setShowSendMoney(true)}
            >
              <Send className="w-4 h-4 mr-3" />
              Send Money
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start border-slate-200/60 hover:bg-slate-50 dark:border-slate-700/60 dark:hover:bg-slate-800"
              onClick={() => setShowAddTransaction(true)}
            >
              <Plus className="w-4 h-4 mr-3" />
              Add Transaction
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start border-slate-200/60 hover:bg-slate-50 dark:border-slate-700/60 dark:hover:bg-slate-800"
              onClick={() => setShowSetBudget(true)}
            >
              <Target className="w-4 h-4 mr-3" />
              Set Budget
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start border-slate-200/60 hover:bg-slate-50 dark:border-slate-700/60 dark:hover:bg-slate-800"
              onClick={() => navigate('/invest')}
            >
              <DollarSign className="w-4 h-4 mr-3" />
              Investment
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start border-slate-200/60 hover:bg-slate-50 dark:border-slate-700/60 dark:hover:bg-slate-800"
              onClick={() => setShowSendMoney(true)}
            >
              <Smartphone className="w-4 h-4 mr-3" />
              Mobile Pay
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Dialogs */}
      <AddTransactionDialog 
        open={showAddTransaction} 
        onOpenChange={setShowAddTransaction} 
      />
      <SendMoneyDialog 
        open={showSendMoney} 
        onOpenChange={setShowSendMoney} 
      />
      <SetBudgetDialog 
        open={showSetBudget} 
        onOpenChange={setShowSetBudget} 
      />
    </div>
  );
}