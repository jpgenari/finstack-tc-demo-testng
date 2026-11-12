import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useAlert, useToast } from '../ui/notification-system';
import { EditProfileDialog } from '../dialogs/edit-profile-dialog';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Shield, 
  Award, 
  TrendingUp,
  CreditCard,
  Home,
  Car,
  Heart,
  Edit,
  Settings,
  Download
} from 'lucide-react';
import { useState } from 'react';

interface ProfileProps {
  user: any;
  onUpdateUser?: (userData: any) => void;
}

const accountSummary = {
  totalAssets: 285420.75,
  monthlyIncome: 5500,
  creditScore: 762,
  accountsSince: '2019',
  totalSavings: 89245.50,
  investments: 58240.32,
  loans: 263500,
  insurance: 595000,
};

const achievements = [
  {
    title: 'First Investment',
    description: 'Made your first investment purchase',
    date: '2023-01-15',
    icon: TrendingUp,
    completed: true,
  },
  {
    title: 'Savings Goal Reached',
    description: 'Achieved your $50,000 savings milestone',
    date: '2023-08-22',
    icon: Award,
    completed: true,
  },
  {
    title: 'Credit Score Excellent',
    description: 'Maintained credit score above 750',
    date: '2024-03-10',
    icon: Shield,
    completed: true,
  },
  {
    title: 'Insurance Protection',
    description: 'Comprehensive insurance coverage active',
    date: '2024-06-05',
    icon: Heart,
    completed: true,
  },
];

const recentActivity = [
  {
    type: 'investment',
    description: 'Purchased 10 shares of AAPL',
    amount: 1852.50,
    date: '2025-01-08',
    icon: TrendingUp,
  },
  {
    type: 'payment',
    description: 'Mortgage payment processed',
    amount: 1850.00,
    date: '2025-01-01',
    icon: Home,
  },
  {
    type: 'deposit',
    description: 'Salary deposit received',
    amount: 5500.00,
    date: '2025-01-01',
    icon: CreditCard,
  },
  {
    type: 'insurance',
    description: 'Auto insurance premium paid',
    amount: 120.00,
    date: '2024-12-28',
    icon: Car,
  },
];

const accountsOverview = [
  {
    type: 'Checking',
    name: 'Main Checking',
    balance: 12450.75,
    status: 'Active',
  },
  {
    type: 'Savings',
    name: 'High-Yield Savings',
    balance: 45230.50,
    status: 'Active',
  },
  {
    type: 'Investment',
    name: 'Investment Portfolio',
    balance: 58240.32,
    status: 'Active',
  },
  {
    type: 'Credit',
    name: 'Platinum Rewards',
    balance: 2340.50,
    status: 'Active',
  },
];

export function Profile({ user, onUpdateUser }: ProfileProps) {
  const alert = useAlert();
  const toast = useToast();
  const [showEditProfile, setShowEditProfile] = useState(false);
  
  const handleEditProfile = () => {
    setShowEditProfile(true);
  };

  const handleExportData = () => {
    toast.success('Data Export Started', 'Your account data is being prepared for download. You will receive an email with the download link within 30 minutes.');
  };

  const handleUpdateInformation = () => {
    setShowEditProfile(true);
  };

  const handleViewAccountDetails = (account: any) => {
    toast.info('Account Details', `Viewing details for ${account.name}. This will redirect to the account details page.`);
    // In a real app, this would navigate to account details page
  };

  const handleViewAllActivity = () => {
    toast.info('Activity History', 'Loading complete activity history. This will redirect to the transaction history page.');
    // In a real app, this would navigate to activity/transaction page
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Profile</h1>
          <p className="text-muted-foreground">Your account information and financial overview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportData}>
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button onClick={handleEditProfile}>
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src="/placeholder-avatar.jpg" />
              <AvatarFallback className="text-2xl">
                {user?.name?.split(' ').map((n: string) => n[0]).join('') || 'JD'}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{user?.name || 'John Doe'}</h2>
              <p className="text-muted-foreground">{user?.email || 'john.doe@example.com'}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Member since {accountSummary.accountsSince}
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  Verified Account
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total Net Worth</p>
              <p className="text-2xl font-bold">${accountSummary.totalAssets.toLocaleString()}</p>
              <Badge className="mt-1">Premium Member</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Financial Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Monthly Income</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">${accountSummary.monthlyIncome.toLocaleString()}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Credit Score</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{accountSummary.creditScore}</p>
                <Badge variant="default" className="mt-1">Excellent</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Total Savings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">${accountSummary.totalSavings.toLocaleString()}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Investments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">${accountSummary.investments.toLocaleString()}</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Email Address</p>
                      <p className="text-sm text-muted-foreground">{user?.email || 'john.doe@example.com'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Phone Number</p>
                      <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-sm text-muted-foreground">123 Main Street<br />New York, NY 10001</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" onClick={handleUpdateInformation}>
                <Edit className="w-4 h-4 mr-2" />
                Update Information
              </Button>
            </CardContent>
          </Card>

          {/* Financial Health */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Health Score</CardTitle>
              <CardDescription>Based on your financial profile and activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Overall Score</span>
                    <span className="font-medium">85/100</span>
                  </div>
                  <Progress value={85} />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Savings Rate</p>
                    <p className="font-medium text-green-600">Excellent</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Debt-to-Income</p>
                    <p className="font-medium text-green-600">Good</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Investment Diversity</p>
                    <p className="font-medium text-orange-600">Fair</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accounts" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {accountsOverview.map((account, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{account.name}</CardTitle>
                    <Badge variant={account.status === 'Active' ? 'default' : 'secondary'}>
                      {account.status}
                    </Badge>
                  </div>
                  <CardDescription>{account.type} Account</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">
                    ${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                  <Button variant="outline" size="sm" className="mt-3" onClick={() => handleViewAccountDetails(account)}>
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest financial transactions and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{activity.description}</p>
                          <p className="text-sm text-muted-foreground">{activity.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          {activity.type === 'deposit' ? '+' : '-'}${activity.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {activity.type}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
              <Button variant="outline" className="w-full mt-4" onClick={handleViewAllActivity}>
                View All Activity
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                Financial Milestones
              </CardTitle>
              <CardDescription>Your achievements and progress on your financial journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                    <div key={index} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        achievement.completed ? 'bg-green-100 dark:bg-green-900/30' : 'bg-muted'
                      }`}>
                        <Icon className={`w-6 h-6 ${
                          achievement.completed ? 'text-green-600' : 'text-muted-foreground'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {achievement.completed ? `Achieved on ${achievement.date}` : 'In Progress'}
                        </p>
                      </div>
                      {achievement.completed && (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          Completed
                        </Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Profile Dialog */}
      <EditProfileDialog 
        open={showEditProfile} 
        onOpenChange={setShowEditProfile}
        user={user}
        onUpdateUser={onUpdateUser}
      />
    </div>
  );
}