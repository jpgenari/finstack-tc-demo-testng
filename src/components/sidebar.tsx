import image_39e9bc28f4d03024a78e834fbff4e985d3feffd1 from 'figma:asset/39e9bc28f4d03024a78e834fbff4e985d3feffd1.png';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  LayoutDashboard, 
  CreditCard, 
  TrendingUp, 
  Shield, 
  Banknote, 
  TrendingDown, 
  Settings, 
  User,
  ChevronLeft,
  ChevronRight,
  Bell,
  Headphones,
  Info,
  Mail,
  HelpCircle,
  FileText
} from 'lucide-react';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, group: 'main' },
  { name: 'Accounts', href: '/accounts', icon: CreditCard, group: 'main' },
  { name: 'Spending', href: '/spending', icon: TrendingDown, group: 'main' },
  { name: 'Notifications', href: '/notifications', icon: Bell, group: 'main' },
  { name: 'Investments', href: '/invest', icon: TrendingUp, group: 'wealth' },
  { name: 'Loans', href: '/loans', icon: Banknote, group: 'wealth' },
  { name: 'Insurance', href: '/insurance', icon: Shield, group: 'wealth' },
  { name: 'Settings', href: '/settings', icon: Settings, group: 'account' },
  { name: 'Profile', href: '/profile', icon: User, group: 'account' },
  { name: 'About Us', href: '/about', icon: Info, group: 'company' },
  { name: 'Contact Us', href: '/contact', icon: Mail, group: 'company' },
  { name: 'FAQ', href: '/faq', icon: HelpCircle, group: 'company' },
  { name: 'Legal', href: '/legal', icon: FileText, group: 'company' },
];

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  const NavItem = ({ item }: { item: typeof navigation[0] }) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.href;
    
    const linkContent = (
      <Link
        to={item.href}
        className={`
          flex items-center gap-3 px-3 py-3 rounded-2xl transition-all duration-200 group relative
          ${isActive 
            ? 'bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900' 
            : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
          }
          ${isCollapsed ? 'justify-center' : ''}
        `}
      >
        <Icon className={`w-5 h-5 transition-all duration-200 ${isActive ? 'text-white dark:text-slate-900' : ''}`} />
        {!isCollapsed && (
          <span className="font-medium">{item.name}</span>
        )}
        {isActive && !isCollapsed && (
          <div className="absolute right-3 w-1.5 h-1.5 bg-white dark:bg-slate-900 rounded-full" />
        )}
      </Link>
    );

    if (isCollapsed) {
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              {linkContent}
            </TooltipTrigger>
            <TooltipContent side="right" className="font-medium">
              {item.name}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return linkContent;
  };

  return (
    <div className={`${isCollapsed ? 'w-20' : 'w-72'} bg-white/80 backdrop-blur-xl border-r border-slate-200/60 transition-all duration-300 flex flex-col h-full dark:bg-slate-900/80 dark:border-slate-700/60`}>
      {/* Header */}
      <div className={`p-6 border-b border-slate-200/60 dark:border-slate-700/60 ${isCollapsed ? 'px-4' : ''}`}>
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <Link to="/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-200/60 dark:border-slate-700/60 group-hover:shadow-md transition-shadow">
                <img 
                  src="https://images.unsplash.com/photo-1639603683079-7398c604497a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBsb2dvJTIwc3ltYm9sfGVufDF8fHx8MTc1NzUxODEyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                  alt="FinStack Logo" 
                  className="w-8 h-8 rounded-lg object-cover"
                />
              </div>
              <div>
                <h1 className="font-semibold text-slate-900 dark:text-white group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-colors">FinStack</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">Banking & Wealth</p>
              </div>
            </Link>
          )}
          {isCollapsed && (
            <Link to="/dashboard" className="block group">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-sm mx-auto border border-slate-200/60 dark:border-slate-700/60 group-hover:shadow-md transition-shadow">
                <img 
                  src={image_39e9bc28f4d03024a78e834fbff4e985d3feffd1} 
                  alt="FinStack Logo" 
                  className="w-8 h-8 rounded-lg object-cover"
                />
              </div>
            </Link>
          )}
        </div>
      </div>

      {/* Toggle Button */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className={`w-full justify-center hover:bg-slate-100 dark:hover:bg-slate-800 ${isCollapsed ? 'px-0' : ''}`}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Collapse
            </>
          )}
        </Button>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {/* Main Section */}
        {!isCollapsed && (
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
            Overview
          </div>
        )}
        {navigation.filter(item => item.group === 'main').map((item) => (
          <NavItem key={item.name} item={item} />
        ))}

        {/* Wealth Section */}
        <div className={`${isCollapsed ? 'mt-8' : 'mt-8'}`}>
          {!isCollapsed && (
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
              Wealth Management
            </div>
          )}
          {navigation.filter(item => item.group === 'wealth').map((item) => (
            <NavItem key={item.name} item={item} />
          ))}
        </div>

        {/* Account Section */}
        <div className={`${isCollapsed ? 'mt-8' : 'mt-8'}`}>
          {!isCollapsed && (
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
              Account
            </div>
          )}
          {navigation.filter(item => item.group === 'account').map((item) => (
            <NavItem key={item.name} item={item} />
          ))}
        </div>

        {/* Company Section */}
        <div className={`${isCollapsed ? 'mt-8' : 'mt-8'}`}>
          {!isCollapsed && (
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
              Company
            </div>
          )}
          {navigation.filter(item => item.group === 'company').map((item) => (
            <NavItem key={item.name} item={item} />
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-slate-200/60 dark:border-slate-700/60">
        {!isCollapsed ? (
          <div className="bg-slate-50/80 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1">Need Help?</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mb-3">Contact our support team for assistance</p>
            <Link to="/support">
              <Button size="sm" className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 border-0 shadow-sm">
                <Headphones className="w-4 h-4 mr-2" />
                Get Support
              </Button>
            </Link>
          </div>
        ) : (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/support"
                  className="flex items-center justify-center w-12 h-12 bg-slate-50/80 dark:bg-slate-800/80 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-all duration-200 mx-auto"
                >
                  <Headphones className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" className="font-medium">
                Get Support
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  );
}