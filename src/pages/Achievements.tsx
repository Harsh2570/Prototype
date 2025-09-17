import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Target, Flame, Calendar, CheckCircle, Lock, PawPrint } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';
import { Input } from '../components/ui/input';

const Achievements = () => {
  const { state, dispatch } = useAppContext();
  const xp = state.xp || 0;
  const level = state.level || 1;
  const pet = state.pet;
  const [petType, setPetType] = useState<'dog' | 'cat'>(pet?.type || 'dog');
  const [petName, setPetName] = useState<string>(pet?.name || 'Buddy');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const achievementCategories = [
    { id: 'all', name: 'All', icon: Trophy },
    { id: 'wellness', name: 'Wellness', icon: Star },
    { id: 'social', name: 'Social', icon: Target },
    { id: 'learning', name: 'Learning', icon: CheckCircle }
  ];

  const allAchievements = [
    {
      id: '1',
      title: 'First Steps',
      description: 'Started your mental health journey',
      icon: '🌱',
      category: 'wellness',
      unlocked: true,
      unlockedAt: '2024-01-15T10:00:00',
      points: 10,
      rarity: 'common'
    },
    {
      id: '2',
      title: 'Mood Tracker',
      description: 'Logged your mood for 7 consecutive days',
      icon: '📊',
      category: 'wellness',
      unlocked: false,
      points: 25,
      rarity: 'uncommon',
      progress: 3,
      target: 7
    },
    {
      id: '3',
      title: 'Community Helper',
      description: 'Helped 5 people in the community forum',
      icon: '🤝',
      category: 'social',
      unlocked: false,
      points: 50,
      rarity: 'rare',
      progress: 1,
      target: 5
    },
    {
      id: '4',
      title: 'Mindful Streaker',
      description: 'Completed 30 days of mindfulness',
      icon: '🧘',
      category: 'wellness',
      unlocked: false,
      points: 100,
      rarity: 'epic',
      progress: 8,
      target: 30
    },
    {
      id: '5',
      title: 'Knowledge Seeker',
      description: 'Read 20 articles in the knowledge hub',
      icon: '📚',
      category: 'learning',
      unlocked: false,
      points: 30,
      rarity: 'uncommon',
      progress: 12,
      target: 20
    },
    {
      id: '6',
      title: 'Chat Champion',
      description: 'Had 50 conversations with the AI assistant',
      icon: '💬',
      category: 'wellness',
      unlocked: false,
      points: 40,
      rarity: 'rare',
      progress: 23,
      target: 50
    },
    {
      id: '7',
      title: 'Habit Master',
      description: 'Maintained a habit streak for 21 days',
      icon: '⚡',
      category: 'wellness',
      unlocked: true,
      unlockedAt: '2024-01-10T15:30:00',
      points: 75,
      rarity: 'epic'
    },
    {
      id: '8',
      title: 'Support Network',
      description: 'Connected with 10 community members',
      icon: '🌐',
      category: 'social',
      unlocked: false,
      points: 35,
      rarity: 'rare',
      progress: 4,
      target: 10
    }
  ];

  const filteredAchievements = allAchievements.filter(achievement => 
    selectedCategory === 'all' || achievement.category === selectedCategory
  );

  const unlockedAchievements = allAchievements.filter(a => a.unlocked);
  const totalPoints = unlockedAchievements.reduce((sum, a) => sum + a.points, 0);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
      case 'uncommon': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'rare': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'epic': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400';
      case 'legendary': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const handleClaimReward = (achievementId: string) => {
    dispatch({ type: 'UNLOCK_ACHIEVEMENT', payload: achievementId });
  };

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {t('page.achievements.title', state.language)}
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            {t('page.achievements.subtitle', state.language)}
          </p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Total Points
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {totalPoints}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Achievements
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {unlockedAchievements.length}/{allAchievements.length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Current Streak
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {state.user?.streak || 0} days
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Flame className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Level
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {Math.floor(totalPoints / 100) + 1}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Level Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Level Progress</CardTitle>
              <CardDescription>
                Earn XP from actions to level up and evolve your pet
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Level {level}</span>
                  <span>{xp % 100}/100 XP</span>
                </div>
                <Progress value={(xp % 100)} className="h-3" />
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {100 - (xp % 100)} XP needed for next level
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex flex-wrap gap-2">
            {achievementCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.id)}
                  size="sm"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {category.name}
                </Button>
              );
            })}
          </div>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className={`relative overflow-hidden ${
                achievement.unlocked 
                  ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/10 dark:to-orange-900/10 border-yellow-200 dark:border-yellow-800' 
                  : 'opacity-75'
              }`}>
                {achievement.unlocked && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                )}
                
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className={`text-4xl mb-3 ${!achievement.unlocked ? 'grayscale' : ''}`}>
                      {achievement.unlocked ? achievement.icon : '🔒'}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {achievement.unlocked ? achievement.title : '???'}
                    </h3>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {achievement.unlocked ? achievement.description : 'Complete requirements to unlock'}
                    </p>
                    
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Badge className={getRarityColor(achievement.rarity)}>
                        {achievement.rarity}
                      </Badge>
                      <Badge variant="outline">
                        {achievement.points} XP
                      </Badge>
                    </div>
                    
                    {!achievement.unlocked && achievement.progress !== undefined && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Progress</span>
                          <span>{achievement.progress}/{achievement.target}</span>
                        </div>
                        <Progress 
                          value={(achievement.progress / achievement.target) * 100} 
                          className="h-2"
                        />
                      </div>
                    )}
                    
                    {achievement.unlocked && achievement.unlockedAt && (
                      <p className="text-xs text-gray-500 mt-2">
                        Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Virtual Pet */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><PawPrint className="w-5 h-5"/> Virtual Pet</CardTitle>
              <CardDescription>Choose, name, and grow your companion</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Button variant={petType==='dog' ? 'default':'outline'} size="sm" onClick={()=>setPetType('dog')}>Dog</Button>
                    <Button variant={petType==='cat' ? 'default':'outline'} size="sm" onClick={()=>setPetType('cat')}>Cat</Button>
                  </div>
                  <div>
                    <Input value={petName} onChange={(e)=>setPetName(e.target.value)} placeholder="Pet name" />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={()=>dispatch({ type:'SET_PET', payload:{ type: petType, name: petName || 'Buddy', stage: pet?.stage || 'baby' } })}>Save Pet</Button>
                    <Button variant="outline" onClick={()=>dispatch({ type:'RENAME_PET', payload: petName || 'Buddy' })} disabled={!pet}>Rename</Button>
                  </div>
                  <p className="text-xs text-gray-500">Evolution: 0-99 XP → Baby, 100-499 XP → Teen, 500+ XP → Adult</p>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center gap-6">
                    <motion.div
                      key={`${pet?.type || petType}-${pet?.stage || 'baby'}`}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 120 }}
                      className="w-40 h-40 rounded-full bg-white dark:bg-gray-800 shadow flex items-center justify-center text-6xl"
                    >
                      {/* Simple emoji placeholder animation; can be replaced with sprite/asset */}
                      <span>
                        { (pet?.type || petType) === 'dog' ? '🐶' : '🐱' }
                      </span>
                    </motion.div>
                    <div className="space-y-1">
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">{pet?.name || petName}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Stage: {pet?.stage || (xp>=500?'adult': xp>=100?'teen':'baby')}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">XP: {xp}</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Daily Challenges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Daily Challenges
              </CardTitle>
              <CardDescription>
                Complete these challenges to earn bonus XP
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: 'Log Your Mood', description: 'Record how you\'re feeling today', xp: 10, completed: false },
                  { title: 'Read an Article', description: 'Learn something new in the knowledge hub', xp: 15, completed: true },
                  { title: 'Help Someone', description: 'Reply to a post in the community forum', xp: 20, completed: false }
                ].map((challenge, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${
                      challenge.completed 
                        ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {challenge.title}
                      </h4>
                      {challenge.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <Lock className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {challenge.description}
                    </p>
                    <Badge variant={challenge.completed ? "default" : "outline"}>
                      +{challenge.xp} XP
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Achievements;