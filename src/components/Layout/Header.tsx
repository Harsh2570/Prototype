import { motion } from 'framer-motion';
import { Bell, Search, Globe2, Sun, Moon, Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { useAppContext } from '../../contexts/AppContext';
import { t } from '../../lib/utils';

const Header = () => {
  const { state, dispatch } = useAppContext();
  const notifications = [
    { id: 'n1', title: state.language === 'hi' ? 'दैनिक लक्ष्य' : 'Daily Goal', desc: state.language === 'hi' ? 'आज का 1 जर्नल पूरा करें' : 'Complete 1 journal today', time: '2m' },
    { id: 'n2', title: state.language === 'hi' ? 'नई सामग्री' : 'New Content', desc: state.language === 'hi' ? 'सोल स्पेस में नई मेडिटेशन' : 'New meditation in Soul Space', time: '1h' },
    { id: 'n3', title: state.language === 'hi' ? 'कम्युनिटी' : 'Community', desc: state.language === 'hi' ? 'आपके पोस्ट पर 2 उत्तर' : '2 replies on your post', time: '3h' },
  ];

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 md:px-6 py-4 lg:ml-64">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          {/* Mobile hamburger menu */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch({ type: 'TOGGLE_MOBILE_MENU' })}
            className="lg:hidden p-2"
          >
            <Menu className="w-5 h-5" />
          </Button>

          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input 
              placeholder={t('header.search.placeholder', state.language)}
              className="pl-10 bg-gray-50 dark:bg-gray-800 border-0"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {/* Theme toggle - show text only on medium screens and up */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            className="flex items-center gap-2"
          >
            {state.isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="hidden md:inline">{state.isDarkMode ? 'Light' : 'Dark'}</span>
          </Button>
          
          {/* Language toggle - hide on small screens */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => dispatch({ type: 'SET_LANGUAGE', payload: state.language === 'en' ? 'hi' : 'en' })}
            className="hidden sm:flex items-center gap-2"
          >
            <Globe2 className="w-4 h-4" />
            <span className="hidden md:inline">{state.language === 'en' ? 'हिन्दी' : 'English'}</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>{state.language === 'hi' ? 'सूचनाएँ' : 'Notifications'}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.map(n => (
                <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-0.5 py-2">
                  <div className="text-sm font-medium">{n.title}</div>
                  <div className="text-xs text-gray-500">{n.desc}</div>
                  <div className="text-[10px] text-gray-400">{n.time}</div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="p-0 rounded-full">
                <Avatar className="w-8 h-8">
                  <AvatarFallback>{state.user?.name?.[0] || 'U'}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel>
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>{state.user?.name?.[0] || 'U'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-medium">{state.user?.name || 'Anonymous User'}</div>
                    <div className="text-xs text-gray-500">{state.user?.email || '—'}</div>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{state.language === 'hi' ? 'प्रोफाइल' : 'Profile'}</DropdownMenuItem>
              <DropdownMenuItem>{state.language === 'hi' ? 'उपलब्धियां' : 'Achievements'} ({state.user?.streak || 0}🔥)</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => window.location.reload()}>{state.language === 'hi' ? 'साइन आउट (डेमो)' : 'Sign out (demo)'}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;