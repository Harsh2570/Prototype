import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, MessageCircle, BarChart3, Book, AlertTriangle, 
  GraduationCap, Lightbulb, Calendar, Users, Trophy,
  CheckSquare, Library, Shield, Settings, Sun, Moon
} from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { t } from '../../lib/utils';
import { Button } from '../ui/button';

const Navigation = () => {
  const location = useLocation();
  const { state, dispatch } = useAppContext();

  const navItems = [
    { path: '/', icon: Home, key: 'nav.dashboard' },
    { path: '/chat', icon: MessageCircle, key: 'nav.chat' },
    { path: '/mood', icon: BarChart3, key: 'nav.mood' },
    { path: '/knowledge', icon: Book, key: 'nav.knowledge' },
    { path: '/emergency', icon: AlertTriangle, key: 'nav.emergency' },
    { path: '/student-space', icon: GraduationCap, key: 'nav.student' },
    { path: '/gamification', icon: Trophy, key: 'nav.achievements' },
    { path: '/soul-space', icon: Lightbulb, key: 'nav.soul' },
    { path: '/escape-tension', icon: CheckSquare, key: 'nav.escape' },
    // removed safety, cognitive, mind-body from navigation per request
    { path: '/sleep', icon: Moon, key: 'nav.sleep' },
    { path: '/vision', icon: Lightbulb, key: 'nav.vision' },
    { path: '/booking', icon: Calendar, key: 'nav.booking' },
    { path: '/community', icon: Users, key: 'nav.community' },
    { path: '/mood-journal', icon: BarChart3, key: 'Mood Journal' as any },
    { path: '/habits', icon: CheckSquare, key: 'nav.habits' },
    { path: '/journal', icon: Book, key: 'Journal' as any },
    { path: '/resources', icon: Library, key: 'nav.resources' },
    { path: '/org', icon: Shield, key: 'nav.org', orgOnly: true },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {state.isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => dispatch({ type: 'TOGGLE_MOBILE_MENU' })}
        />
      )}
      
      {/* Navigation sidebar */}
      <nav className={`bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 w-64 min-h-screen fixed left-0 top-0 z-50 transform transition-transform duration-300 ease-in-out ${
        state.isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">MITRA</h1>
            <p className="text-xs text-gray-600 dark:text-gray-400">Mental Health Platform</p>
          </div>
        </div>

        <div className="space-y-2">
          {navItems.map((item) => {
            if (item.orgOnly && state.user?.type !== 'organisation') return null;
            
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link key={item.path} to={item.path} onClick={() => {
                // Close mobile menu when navigation item is clicked
                if (state.isMobileMenuOpen) {
                  dispatch({ type: 'TOGGLE_MOBILE_MENU' });
                }
              }}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive 
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{
                    item.key==='Journal' ? (state.language==='hi' ? 'जर्नल' : 'Journal') :
                    item.key==='Mood Journal' ? (state.language==='hi' ? 'मूड जर्नल' : 'Mood Journal') :
                    t(item.key, state.language)
                  }</span>
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
              className="w-9 h-9 p-0"
            >
              {state.isDarkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
          </div>
          
          {state.user && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {state.user.name?.[0] || 'A'}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {state.user.name || 'Anonymous User'}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {state.user.streak} day streak 🔥
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
    </>
  );
};

export default Navigation;