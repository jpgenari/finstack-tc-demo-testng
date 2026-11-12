import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useToast } from '../ui/notification-system';
import { CallInterface } from '../support/call-interface';
import { ChatInterface } from '../support/chat-interface';
import { 
  Headphones, 
  MessageCircle, 
  Phone, 
  Mail,
  Clock,
  User,
  FileText,
  Video,
  AlertCircle,
  CheckCircle,
  MapPin,
  Calendar
} from 'lucide-react';

export function Support() {
  const toast = useToast();
  const location = useLocation();
  const [currentPageContext, setCurrentPageContext] = useState('');
  const [showChatInterface, setShowChatInterface] = useState(false);
  const [showCallInterface, setShowCallInterface] = useState(false);
  const [callType, setCallType] = useState<'regular' | 'emergency'>('regular');

  useEffect(() => {
    // Update support context based on current location
    const getPageContext = (pathname: string) => {
      switch (pathname) {
        case '/dashboard':
          return 'Dashboard & Overview';
        case '/accounts':
          return 'Account Management';
        case '/spending':
          return 'Spending & Transactions';
        case '/insurance':
          return 'Insurance Services';
        case '/loans':
          return 'Loans & Credit';
        case '/invest':
          return 'Investment Services';
        case '/settings':
          return 'Account Settings';
        case '/profile':
          return 'Profile Management';
        default:
          return 'General Banking';
      }
    };

    setCurrentPageContext(getPageContext(location.pathname));
  }, [location.pathname]);

  const supportOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team',
      status: 'Available',
      waitTime: '< 2 minutes',
      action: () => setShowChatInterface(true)
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak with a representative',
      status: 'Available 24/7',
      waitTime: '< 5 minutes',
      action: () => {
        setShowCallInterface(true);
        setCallType('regular');
      }
    },
    {
      icon: Video,
      title: 'Video Call',
      description: 'Face-to-face assistance',
      status: 'Available',
      waitTime: '< 10 minutes',
      action: () => toast.showInfo('Video Call', 'Scheduling video call...')
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send detailed inquiries',
      status: 'Available',
      waitTime: '< 4 hours',
      action: () => toast.showInfo('Email Support', 'Opening email form...')
    }
  ];

  const quickHelp = [
    {
      icon: FileText,
      title: 'Account Statements',
      description: 'Download and view statements',
      relevantPages: ['accounts', 'dashboard']
    },
    {
      icon: AlertCircle,
      title: 'Report Fraud',
      description: 'Suspicious activity or transactions',
      relevantPages: ['spending', 'accounts']
    },
    {
      icon: CheckCircle,
      title: 'Update Information',
      description: 'Change personal details',
      relevantPages: ['profile', 'settings']
    },
    {
      icon: MapPin,
      title: 'Find ATMs/Branches',
      description: 'Locate nearby services',
      relevantPages: ['dashboard']
    }
  ];

  const pageSpecificHelp = {
    '/dashboard': [
      'Understanding your dashboard overview',
      'Setting up account alerts',
      'Customizing your dashboard view'
    ],
    '/accounts': [
      'Opening new accounts',
      'Managing existing accounts',
      'Understanding account fees',
      'Account closure procedures'
    ],
    '/spending': [
      'Categorizing transactions',
      'Setting spending limits',
      'Disputing transactions',
      'Understanding spending insights'
    ],
    '/insurance': [
      'Filing insurance claims',
      'Understanding coverage options',
      'Policy renewals and updates',
      'Getting insurance quotes'
    ],
    '/loans': [
      'Loan application process',
      'Making loan payments',
      'Understanding loan terms',
      'Refinancing options'
    ],
    '/invest': [
      'Investment account setup',
      'Understanding market data',
      'Portfolio management',
      'Investment strategy guidance'
    ],
    '/settings': [
      'Security settings configuration',
      'Notification preferences',
      'Account preferences',
      'Two-factor authentication setup'
    ],
    '/profile': [
      'Updating personal information',
      'Document verification',
      'Profile picture changes',
      'Contact information updates'
    ]
  };

  const currentPageHelp = pageSpecificHelp[location.pathname] || [
    'General account assistance',
    'Navigation help',
    'Service information',
    'Technical support'
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
          <Headphones className="w-8 h-8 text-slate-600 dark:text-slate-300" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Get Support</h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
          We're here to help with your {currentPageContext.toLowerCase()} needs. Choose your preferred support method below.
        </p>
        <Badge variant="secondary" className="text-sm">
          <MapPin className="w-3 h-3 mr-1" />
          Currently viewing: {currentPageContext}
        </Badge>
      </div>

      {/* Support Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {supportOptions.map((option, index) => {
          const Icon = option.icon;
          return (
            <Card key={index} className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60 hover:shadow-lg transition-all duration-200 cursor-pointer"
                  onClick={option.action}>
              <CardContent className="p-6 text-center">
                <Icon className="w-8 h-8 text-slate-600 dark:text-slate-300 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{option.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">{option.description}</p>
                <div className="space-y-2">
                  <Badge variant="outline" className="text-xs">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {option.status}
                  </Badge>
                  <div className="flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="w-3 h-3 mr-1" />
                    {option.waitTime}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Page-Specific Help */}
        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-slate-600 dark:text-slate-300" />
              Help with {currentPageContext}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentPageHelp.map((helpItem, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer"
                   onClick={() => toast.showInfo('Help Topic', `Getting help with: ${helpItem}`)}>
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-700 dark:text-slate-300">{helpItem}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <User className="w-6 h-6 text-slate-600 dark:text-slate-300" />
              Quick Help Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {quickHelp.map((action, index) => {
              const Icon = action.icon;
              const isRelevant = action.relevantPages.some(page => location.pathname.includes(page));
              return (
                <div key={index} className={`flex items-start gap-3 p-3 rounded-lg transition-colors cursor-pointer ${
                  isRelevant ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'
                }`}
                     onClick={() => toast.showInfo('Quick Action', `Opening: ${action.title}`)}>
                  <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                    isRelevant ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300'
                  }`} />
                  <div>
                    <h4 className={`font-medium ${
                      isRelevant ? 'text-blue-900 dark:text-blue-100' : 'text-slate-900 dark:text-white'
                    }`}>
                      {action.title}
                      {isRelevant && <Badge className="ml-2 text-xs" variant="secondary">Relevant</Badge>}
                    </h4>
                    <p className={`text-sm ${
                      isRelevant ? 'text-blue-700 dark:text-blue-300' : 'text-slate-600 dark:text-slate-300'
                    }`}>
                      {action.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Emergency Support */}
      <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 mt-1" />
            <div>
              <h3 className="font-semibold text-red-900 dark:text-red-100 mb-2">Emergency Support</h3>
              <p className="text-red-700 dark:text-red-300 text-sm mb-4">
                For urgent matters like fraud, lost cards, or suspicious activity, contact us immediately.
              </p>
              <div className="flex gap-3">
                <Button 
                  size="sm" 
                  className="bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => {
                    setShowCallInterface(true);
                    setCallType('emergency');
                  }}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Emergency Line
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-red-200 text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-900/30"
                  onClick={() => toast.showError('Fraud Report', 'Reporting fraud...')}
                >
                  Report Fraud
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Support Hours */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-slate-600 dark:text-slate-300" />
            Support Hours
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-3">Regular Support</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Live Chat</span>
                  <Badge variant="secondary">24/7</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Phone Support</span>
                  <Badge variant="secondary">24/7</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Video Calls</span>
                  <span className="text-slate-600 dark:text-slate-300">9 AM - 9 PM EST</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-3">Specialized Support</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Investment Advice</span>
                  <span className="text-slate-600 dark:text-slate-300">9 AM - 6 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Loan Assistance</span>
                  <span className="text-slate-600 dark:text-slate-300">8 AM - 8 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Technical Support</span>
                  <Badge variant="secondary">24/7</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Chat Interface */}
      <ChatInterface 
        open={showChatInterface} 
        onClose={() => setShowChatInterface(false)} 
      />

      {/* Call Interface */}
      <CallInterface 
        open={showCallInterface} 
        onClose={() => setShowCallInterface(false)} 
        callType={callType}
      />
    </div>
  );
}