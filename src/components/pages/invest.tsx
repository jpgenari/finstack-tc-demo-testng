import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Target, PieChart as PieChartIcon, BarChart3, Star, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { NewInvestmentDialog } from '../dialogs/new-investment-dialog';
import { useAlert, useToast } from '../ui/notification-system';

const portfolioData = [
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 47500 },
  { month: 'Mar', value: 46800 },
  { month: 'Apr', value: 51200 },
  { month: 'May', value: 53800 },
  { month: 'Jun', value: 58240 },
];

const assetAllocation = [
  { name: 'Stocks', value: 35000, percentage: 60, color: '#8884d8' },
  { name: 'Bonds', value: 14000, percentage: 24, color: '#82ca9d' },
  { name: 'ETFs', value: 7000, percentage: 12, color: '#ffc658' },
  { name: 'Cash', value: 2240, percentage: 4, color: '#ff7300' },
];

const holdings = [
  { symbol: 'AAPL', name: 'Apple Inc.', shares: 50, price: 185.20, change: 2.4, value: 9260 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 35, price: 412.80, change: -1.2, value: 14448 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 15, price: 175.90, change: 3.1, value: 2638.50 },
  { symbol: 'TSLA', name: 'Tesla Inc.', shares: 25, price: 248.42, change: -2.8, value: 6210.50 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 20, price: 785.30, change: 5.2, value: 15706 },
];

const investmentProducts = [
  {
    id: '1',
    name: 'Conservative Portfolio',
    description: 'Low-risk, stable returns',
    expectedReturn: '4-6%',
    riskLevel: 'Low',
    minInvestment: 1000,
    allocation: { stocks: 20, bonds: 70, cash: 10 },
    color: '#22c55e',
  },
  {
    id: '2',
    name: 'Balanced Portfolio',
    description: 'Moderate risk, balanced growth',
    expectedReturn: '7-9%',
    riskLevel: 'Medium',
    minInvestment: 5000,
    allocation: { stocks: 60, bonds: 30, cash: 10 },
    color: '#f59e0b',
  },
  {
    id: '3',
    name: 'Growth Portfolio',
    description: 'Higher risk, growth potential',
    expectedReturn: '10-12%',
    riskLevel: 'High',
    minInvestment: 10000,
    allocation: { stocks: 80, bonds: 15, cash: 5 },
    color: '#ef4444',
  },
];

const marketNews = [
  {
    title: 'Tech Stocks Rally on AI Optimism',
    summary: 'Technology companies see gains as artificial intelligence development accelerates.',
    time: '2 hours ago',
    impact: 'positive',
  },
  {
    title: 'Federal Reserve Maintains Interest Rates',
    summary: 'Central bank holds rates steady, citing economic stability concerns.',
    time: '4 hours ago',
    impact: 'neutral',
  },
  {
    title: 'Energy Sector Shows Strong Performance',
    summary: 'Oil and gas companies outperform market expectations in Q4.',
    time: '6 hours ago',
    impact: 'positive',
  },
];

export function Invest() {
  const alert = useAlert();
  const toast = useToast();
  const [isNewInvestmentDialogOpen, setIsNewInvestmentDialogOpen] = useState(false);
  const [selectedInvestmentProduct, setSelectedInvestmentProduct] = useState<any>(null);
  const [portfolioValue, setPortfolioValue] = useState(58240);
  const [assetAllocations, setAssetAllocations] = useState(assetAllocation);
  const [cashAvailable, setCashAvailable] = useState(12500);

  const totalValue = assetAllocations.reduce((sum, asset) => sum + asset.value, 0);
  const totalGain = portfolioValue - portfolioData[0].value;
  const gainPercentage = (totalGain / portfolioData[0].value) * 100;

  const handleNewInvestment = (product?: any) => {
    if (product) {
      setSelectedInvestmentProduct(product);
    }
    setIsNewInvestmentDialogOpen(true);
  };

  const handleInvestmentComplete = (investment: any) => {
    const amount = investment.amount;
    
    // Update portfolio value
    setPortfolioValue(prev => prev + amount);
    
    // Update cash available
    setCashAvailable(prev => prev - amount);
    
    // Update asset allocation based on investment type
    if (investment.portfolio) {
      const allocation = investment.portfolio.allocation;
      const stocksAmount = (amount * allocation.stocks) / 100;
      const bondsAmount = (amount * allocation.bonds) / 100;
      const cashAmount = (amount * allocation.cash) / 100;
      
      setAssetAllocations(prev => {
        const updated = [...prev];
        updated[0] = { ...updated[0], value: updated[0].value + stocksAmount };
        updated[1] = { ...updated[1], value: updated[1].value + bondsAmount };
        updated[3] = { ...updated[3], value: updated[3].value + cashAmount };
        
        // Recalculate percentages
        const newTotal = updated.reduce((sum, asset) => sum + asset.value, 0);
        return updated.map(asset => ({
          ...asset,
          percentage: Math.round((asset.value / newTotal) * 100)
        }));
      });
    }
    
    toast.success(
      'Portfolio Updated',
      `Your investment of $${amount.toLocaleString()} has been added to your portfolio. New total value: $${(totalValue + amount).toLocaleString()}`,
      8000,
      {
        text: 'View Portfolio',
        action: () => {
          // Could navigate to a detailed portfolio view
        }
      }
    );
  };

  const handleScheduleConsultation = () => {
    alert.showInfo(
      'Schedule Investment Consultation',
      'Our investment advisors can help you analyze your portfolio, develop strategies, plan for retirement, and optimize asset allocation. Consultation options include phone (Mon-Fri 8AM-6PM), video calls, in-person appointments, and 24/7 email support. Call 1-800-INVEST-1 to schedule your free consultation.'
    );
  };

  const handleViewAllHoldings = () => {
    toast.info(
      'Portfolio Details',
      `Your complete portfolio includes individual stocks, ETFs, mutual funds, bonds, and alternative investments. Total positions: 25, Total value: $${totalValue.toLocaleString()}. Use the mobile app or web portal for detailed analytics.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Investment Portfolio</h1>
          <p className="text-muted-foreground">Grow your wealth with smart investment strategies</p>
        </div>
        <Button onClick={() => handleNewInvestment()}>
          <Plus className="w-4 h-4 mr-2" />
          New Investment
        </Button>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Portfolio Value</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              +{gainPercentage.toFixed(1)}% YTD
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Gain/Loss</CardTitle>
            <BarChart3 className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+${totalGain.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Since January</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Day's Change</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+$1,245</div>
            <p className="text-xs text-green-600">+2.18%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Cash Available</CardTitle>
            <Target className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${cashAvailable.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Ready to invest</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="holdings">Holdings</TabsTrigger>
          <TabsTrigger value="products">Investment Products</TabsTrigger>
          <TabsTrigger value="news">Market News</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Portfolio Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Performance</CardTitle>
                <CardDescription>6-month performance overview</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={portfolioData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Portfolio Value']} />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="hsl(var(--primary))" 
                      fillOpacity={1} 
                      fill="url(#colorValue)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Asset Allocation */}
            <Card>
              <CardHeader>
                <CardTitle>Asset Allocation</CardTitle>
                <CardDescription>Current portfolio distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={assetAllocations}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {assetAllocations.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Value']} />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="space-y-3">
                    {assetAllocations.map((asset) => (
                      <div key={asset.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{ backgroundColor: asset.color }}
                          />
                          <span className="text-sm font-medium">{asset.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{asset.percentage}%</p>
                          <p className="text-xs text-muted-foreground">${asset.value.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="holdings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Holdings</CardTitle>
              <CardDescription>Your stock and ETF positions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {holdings.map((holding) => (
                  <div key={holding.symbol} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="font-bold text-primary">{holding.symbol.slice(0, 2)}</span>
                      </div>
                      <div>
                        <p className="font-medium">{holding.symbol}</p>
                        <p className="text-sm text-muted-foreground">{holding.name}</p>
                        <p className="text-xs text-muted-foreground">{holding.shares} shares</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-medium">${holding.value.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">${holding.price}</p>
                      <div className={`flex items-center gap-1 text-sm ${
                        holding.change >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {holding.change >= 0 ? (
                          <ArrowUpRight className="w-3 h-3" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3" />
                        )}
                        <span>{Math.abs(holding.change)}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4" onClick={handleViewAllHoldings}>
                View All Holdings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {investmentProducts.map((product) => (
              <Card key={product.id} className="relative">
                {product.name.includes('Balanced') && (
                  <Badge className="absolute top-4 right-4 bg-blue-500">
                    <Star className="w-3 h-3 mr-1" />
                    Popular
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Expected Return</p>
                      <p className="text-lg font-bold" style={{ color: product.color }}>
                        {product.expectedReturn}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Risk Level</p>
                      <Badge variant={
                        product.riskLevel === 'Low' ? 'default' : 
                        product.riskLevel === 'Medium' ? 'secondary' : 'destructive'
                      }>
                        {product.riskLevel}
                      </Badge>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Allocation</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Stocks: {product.allocation.stocks}%</span>
                        <span>Bonds: {product.allocation.bonds}%</span>
                        <span>Cash: {product.allocation.cash}%</span>
                      </div>
                      <div className="flex h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-blue-500" 
                          style={{ width: `${product.allocation.stocks}%` }}
                        />
                        <div 
                          className="bg-green-500" 
                          style={{ width: `${product.allocation.bonds}%` }}
                        />
                        <div 
                          className="bg-gray-400" 
                          style={{ width: `${product.allocation.cash}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground">Minimum Investment</p>
                    <p className="font-medium">${product.minInvestment.toLocaleString()}</p>
                  </div>
                  
                  <Button className="w-full" onClick={() => handleNewInvestment(product)}>Invest Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="news" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Market News</CardTitle>
                <CardDescription>Latest market updates and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {marketNews.map((news, index) => (
                    <div key={index} className="border border-border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{news.title}</h4>
                        <Badge variant={
                          news.impact === 'positive' ? 'default' : 
                          news.impact === 'negative' ? 'destructive' : 'secondary'
                        }>
                          {news.impact}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{news.summary}</p>
                      <p className="text-xs text-muted-foreground">{news.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Investment Tips</CardTitle>
                <CardDescription>Expert advice for smart investing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-100">Diversification</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Spread your investments across different asset classes to reduce risk.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <h4 className="font-medium text-green-900 dark:text-green-100">Long-term Focus</h4>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Stay committed to your investment strategy for long-term growth.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <h4 className="font-medium text-orange-900 dark:text-orange-100">Regular Reviews</h4>
                    <p className="text-sm text-orange-700 dark:text-orange-300">
                      Review and rebalance your portfolio quarterly to maintain allocation.
                    </p>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full" onClick={handleScheduleConsultation}>
                  Schedule Consultation
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <NewInvestmentDialog 
        open={isNewInvestmentDialogOpen} 
        onOpenChange={setIsNewInvestmentDialogOpen}
        selectedProduct={selectedInvestmentProduct}
        onInvestmentComplete={handleInvestmentComplete}
      />
    </div>
  );
}