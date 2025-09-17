import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MessageCircle, BarChart3, Book, AlertTriangle, 
  GraduationCap, Lightbulb, Calendar, Users, Trophy,
  CheckSquare, Library, TrendingUp, Heart, Smile
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { useAppContext } from '../contexts/AppContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';

const Dashboard = () => {
  const { state } = useAppContext();
  const [openTip, setOpenTip] = useState(false);

  const quickActions = [
    {
      title: 'Chat Support',
      description: 'Talk to our AI companion',
      icon: MessageCircle,
      path: '/chat',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Mood Tracker',
      description: 'Log your daily mood',
      icon: BarChart3,
      path: '/mood',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Knowledge Hub',
      description: 'Learn about mental health',
      icon: Book,
      path: '/knowledge',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Emergency Support',
      description: 'Get immediate help',
      icon: AlertTriangle,
      path: '/emergency',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      title: 'Student Support',
      description: 'Academic stress resources',
      icon: GraduationCap,
      path: '/student',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      title: 'Book Session',
      description: 'Schedule with counselor',
      icon: Calendar,
      path: '/booking',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
  ];

  const stats = [
    { label: 'Days Active', value: state.user?.streak || 0, icon: TrendingUp },
    { label: 'Mood Entries', value: state.moods.length, icon: Heart },
    { label: 'Achievements', value: state.achievements.filter(a => a.unlocked).length, icon: Trophy },
    { label: 'Happy Days', value: state.moods.filter(m => m.mood >= 4).length, icon: Smile },
  ];

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back{state.user?.name ? `, ${state.user.name}` : ''}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            How are you feeling today? Let's continue your mental health journey.
          </p>
        </motion.div>

        {/* Emergency SOS Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <Link to="/emergency">
            <Button 
              variant="destructive" 
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-3"
            >
              <AlertTriangle className="w-6 h-6" />
              <span className="text-lg">🆘 EMERGENCY SOS</span>
              <AlertTriangle className="w-6 h-6" />
            </Button>
          </Link>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {stat.label}
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {stat.value}
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Today's Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Today's Progress</CardTitle>
              <CardDescription>Keep up the great work!</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Daily Goals</span>
                    <span>3/5 completed</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <CheckSquare className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Gratitude Journal</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Completed</p>
                  </div>
                  
                  <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <Heart className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Mood Check</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Pending</p>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Community</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Visit today</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to={action.path}>
                <Card className={`hover:shadow-lg transition-shadow cursor-pointer ${action.bgColor} border-0`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {action.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Daily Wellness Tip
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Take a 5-minute break every hour to practice deep breathing. 
                    It can help reduce stress and improve focus throughout your day.
                  </p>
                </div>
                <Button variant="outline" onClick={()=>setOpenTip(true)}>
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
          <Dialog open={openTip} onOpenChange={setOpenTip}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Deep Breathing – Quick Guide</DialogTitle>
                <DialogDescription>
                  Follow these simple steps. This is demo content; adapt as needed.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <ol className="list-decimal pl-5 space-y-1">
                  <li>Inhale through your nose for 4 seconds.</li>
                  <li>Hold your breath for 4 seconds.</li>
                  <li>Exhale slowly through your mouth for 6 seconds.</li>
                  <li>Repeat for 3–5 minutes.</li>
                </ol>
                <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-900/20">
                  Tips: Sit comfortably, relax your shoulders, and focus on the breath.
                </div>
                <div className="flex gap-2">
                  <Link to="/knowledge" className="underline text-blue-600">Explore Knowledge Hub</Link>
                  <span>•</span>
                  <Link to="/soul-space" className="underline text-blue-600">Start a 3-min meditation</Link>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;