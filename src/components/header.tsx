import { Bell, Search, LogOut, Settings, User, ChevronDown, CreditCard, TrendingUp } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useAppContext } from '../App';

interface HeaderProps {
  user: any;
  onLogout: () => void;
}

export function Header({ user, onLogout }: HeaderProps) {
  const { searchQuery, setSearchQuery } = useAppContext();
  const navigate = useNavigate();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    // You can add search logic here, like filtering results in real-time
  };

  return (
    <header className="bg-white/60 backdrop-blur-xl border-b border-slate-200/60 px-6 py-4 dark:bg-slate-900/60 dark:border-slate-700/60">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex items-center gap-6 flex-1 max-w-2xl">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input 
              placeholder="Search transactions, accounts, or ask AI..." 
              value={searchQuery}
              onChange={handleSearch}
              className="pl-12 pr-4 py-3 bg-slate-50/80 border-slate-200/60 rounded-2xl focus:bg-white focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all dark:bg-slate-800/80 dark:border-slate-700/60 dark:focus:bg-slate-700"
            />
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="hidden lg:flex items-center gap-6 mr-6">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-slate-600 dark:text-slate-300">Balance:</span>
            <span className="font-semibold text-slate-900 dark:text-white">$58,492</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-green-600 font-medium">+2.4%</span>
          </div>
        </div>
        
        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <Link to="/notifications">
            <Button variant="ghost" size="icon" className="relative hover:bg-slate-100/80 dark:hover:bg-slate-800/80 rounded-2xl">
              <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs border-2 border-white dark:border-slate-900">
                3
              </Badge>
            </Button>
          </Link>
          
          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 rounded-2xl">
                <Avatar className="w-9 h-9 ring-2 ring-slate-200/60 dark:ring-slate-600/60">
                  <AvatarImage src="/placeholder-avatar.jpg" />
                  <AvatarFallback className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium">
                    {user?.name?.split(' ').map((n: string) => n[0]).join('') || 'JD'}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block text-left">
                  <div className="font-medium text-slate-900 dark:text-white text-sm">
                    {user?.name || 'John Doe'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Premium Member
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2">
              <div className="px-3 py-2 mb-2">
                <div className="font-medium text-slate-900 dark:text-white">
                  {user?.name || 'John Doe'}
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  john.doe@email.com
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/profile')} className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer">
                <User className="w-4 h-4" />
                View Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/accounts')} className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer">
                <CreditCard className="w-4 h-4" />
                Account Settings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/settings')} className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer">
                <Settings className="w-4 h-4" />
                Preferences
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={onLogout}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}