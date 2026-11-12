import { useState } from 'react';
import { Bell, Check, X, Filter, MoreHorizontal, CreditCard, TrendingUp, Shield, Banknote, AlertTriangle, Info } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

interface Notification {
  id: string;
  type: 'transaction' | 'security' | 'investment' | 'loan' | 'insurance' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  actionRequired?: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'transaction',
    title: 'Payment Received',
    message: 'Your salary of $5,250.00 has been deposited to your checking account.',
    timestamp: '2 hours ago',
    isRead: false,
    priority: 'medium'
  },
  {
    id: '2',
    type: 'security',
    title: 'Security Alert',
    message: 'New device login detected from San Francisco, CA. If this wasn\'t you, please secure your account.',
    timestamp: '4 hours ago',
    isRead: false,
    priority: 'high',
    actionRequired: true
  },
  {
    id: '3',
    type: 'investment',
    title: 'Portfolio Update',
    message: 'Your portfolio gained 2.4% today (+$1,240). Tech stocks are performing well.',
    timestamp: '6 hours ago',
    isRead: true,
    priority: 'low'
  },
  {
    id: '4',
    type: 'loan',
    title: 'Loan Payment Due',
    message: 'Your car loan payment of $425.00 is due in 3 days. Set up autopay to avoid late fees.',
    timestamp: '1 day ago',
    isRead: false,
    priority: 'medium',
    actionRequired: true
  },
  {
    id: '5',
    type: 'insurance',
    title: 'Policy Renewal',
    message: 'Your home insurance policy is up for renewal in 30 days. Review your coverage options.',
    timestamp: '2 days ago',
    isRead: true,
    priority: 'medium'
  },
  {
    id: '6',
    type: 'system',
    title: 'Maintenance Notice',
    message: 'Scheduled maintenance will occur tonight from 2-4 AM EST. Services may be temporarily unavailable.',
    timestamp: '3 days ago',
    isRead: true,
    priority: 'low'
  }
];

export function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [activeTab, setActiveTab] = useState('all');

  const getIcon = (type: string) => {
    switch (type) {
      case 'transaction': return CreditCard;
      case 'security': return Shield;
      case 'investment': return TrendingUp;
      case 'loan': return Banknote;
      case 'insurance': return Shield;
      case 'system': return Info;
      default: return Bell;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-950 dark:border-red-800';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200 dark:text-orange-400 dark:bg-orange-950 dark:border-orange-800';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-950 dark:border-blue-800';
      default: return 'text-slate-600 bg-slate-50 border-slate-200 dark:text-slate-400 dark:bg-slate-950 dark:border-slate-800';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => notif.id === id ? { ...notif, isRead: true } : notif)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const filterNotifications = (type: string) => {
    if (type === 'all') return notifications;
    if (type === 'unread') return notifications.filter(n => !n.isRead);
    if (type === 'action') return notifications.filter(n => n.actionRequired);
    return notifications.filter(n => n.type === type);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const actionCount = notifications.filter(n => n.actionRequired && !n.isRead).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Notifications</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Stay updated with your financial activities and important alerts
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="rounded-xl"
          >
            <Check className="w-4 h-4 mr-2" />
            Mark All Read
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="rounded-xl">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setActiveTab('all')}>All Notifications</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('unread')}>Unread Only</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('action')}>Action Required</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('transaction')}>Transactions</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('security')}>Security</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Total</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{notifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/50 rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Unread</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{unreadCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 dark:bg-red-900/50 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Action Required</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{actionCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-xl flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Read</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{notifications.length - unreadCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6 bg-slate-100/80 dark:bg-slate-800/80 rounded-2xl p-1">
          <TabsTrigger value="all" className="rounded-xl">All</TabsTrigger>
          <TabsTrigger value="unread" className="rounded-xl">Unread</TabsTrigger>
          <TabsTrigger value="action" className="rounded-xl">Action</TabsTrigger>
          <TabsTrigger value="transaction" className="rounded-xl">Finance</TabsTrigger>
          <TabsTrigger value="security" className="rounded-xl">Security</TabsTrigger>
          <TabsTrigger value="system" className="rounded-xl">System</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filterNotifications(activeTab).length === 0 ? (
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 rounded-2xl">
              <CardContent className="p-8 text-center">
                <Bell className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No notifications</h3>
                <p className="text-slate-600 dark:text-slate-400">You're all caught up! No notifications in this category.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filterNotifications(activeTab).map((notification) => {
                const Icon = getIcon(notification.type);
                return (
                  <Card 
                    key={notification.id} 
                    className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-slate-200/60 dark:border-slate-700/60 rounded-2xl transition-all hover:shadow-lg ${
                      !notification.isRead ? 'ring-2 ring-blue-500/20 bg-blue-50/50 dark:bg-blue-950/20' : ''
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getPriorityColor(notification.priority)}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-medium text-slate-900 dark:text-white">{notification.title}</h3>
                                {!notification.isRead && (
                                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                )}
                                {notification.actionRequired && (
                                  <Badge variant="destructive" className="text-xs">Action Required</Badge>
                                )}
                                <Badge variant="outline" className="text-xs capitalize">
                                  {notification.priority}
                                </Badge>
                              </div>
                              <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">{notification.message}</p>
                              <p className="text-xs text-slate-500 dark:text-slate-500">{notification.timestamp}</p>
                            </div>
                            
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="rounded-lg">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                {!notification.isRead && (
                                  <DropdownMenuItem onClick={() => markAsRead(notification.id)}>
                                    <Check className="w-4 h-4 mr-2" />
                                    Mark as Read
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem 
                                  onClick={() => deleteNotification(notification.id)}
                                  className="text-red-600 dark:text-red-400"
                                >
                                  <X className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                          
                          {notification.actionRequired && !notification.isRead && (
                            <div className="mt-3 flex gap-2">
                              <Button size="sm" className="rounded-lg">
                                Take Action
                              </Button>
                              <Button variant="outline" size="sm" className="rounded-lg">
                                Dismiss
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}