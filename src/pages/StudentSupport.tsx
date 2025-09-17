import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Clock, Star, Bookmark, Search, Filter } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const StudentSupport = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>(['1', '3']);

  const studyTips = [
    {
      id: '1',
      title: 'Pomodoro Technique for Better Focus',
      content: 'Break your study sessions into 25-minute focused intervals followed by 5-minute breaks. This helps maintain concentration and prevents burnout.',
      category: 'Study Techniques',
      readTime: '3 min read',
      difficulty: 'Beginner',
      rating: 4.8
    },
    {
      id: '2',
      title: 'Managing Exam Anxiety',
      content: 'Learn breathing techniques and preparation strategies to reduce stress before and during exams. Practice mindfulness to stay calm.',
      category: 'Mental Health',
      readTime: '5 min read',
      difficulty: 'Intermediate',
      rating: 4.9
    },
    {
      id: '3',
      title: 'Creating an Effective Study Schedule',
      content: 'Plan your study time efficiently by prioritizing subjects, setting realistic goals, and including regular breaks in your schedule.',
      category: 'Time Management',
      readTime: '4 min read',
      difficulty: 'Beginner',
      rating: 4.7
    },
    {
      id: '4',
      title: 'Note-Taking Strategies That Work',
      content: 'Discover the Cornell method, mind mapping, and digital note-taking tools to improve information retention and organization.',
      category: 'Study Techniques',
      readTime: '6 min read',
      difficulty: 'Intermediate',
      rating: 4.6
    },
    {
      id: '5',
      title: 'Dealing with Academic Pressure',
      content: 'Understand how to cope with high expectations, perfectionism, and competitive environments while maintaining mental health.',
      category: 'Mental Health',
      readTime: '7 min read',
      difficulty: 'Advanced',
      rating: 4.8
    },
    {
      id: '6',
      title: 'Building Healthy Study Habits',
      content: 'Establish routines that promote long-term academic success, including proper sleep, nutrition, and exercise habits.',
      category: 'Lifestyle',
      readTime: '5 min read',
      difficulty: 'Beginner',
      rating: 4.5
    }
  ];

  const motivationalQuotes = [
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "The expert in anything was once a beginner.",
    "Your limitation—it's only your imagination.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones."
  ];

  const categories = Array.from(new Set(studyTips.map(tip => tip.category)));

  const filteredTips = studyTips.filter(tip => {
    const matchesSearch = tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tip.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tip.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleBookmark = (id: string) => {
    setBookmarkedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'Advanced': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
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
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Student Support
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Academic resources, study tips, and mental health support for students
          </p>
        </motion.div>

        {/* Daily Motivation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-0">
            <CardContent className="p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Daily Motivation
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-lg italic">
                  "{motivationalQuotes[new Date().getDay()]}"
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <Tabs defaultValue="tips" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tips">Study Tips</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="bookmarks">Bookmarks</TabsTrigger>
          </TabsList>

          <TabsContent value="tips" className="space-y-6">
            {/* Search and Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-4">
                    <div className="flex-1 min-w-64">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <Input
                          placeholder="Search study tips..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant={selectedCategory === 'all' ? 'default' : 'outline'}
                        onClick={() => setSelectedCategory('all')}
                        size="sm"
                      >
                        <Filter className="w-4 h-4 mr-2" />
                        All
                      </Button>
                      {categories.map(category => (
                        <Button
                          key={category}
                          variant={selectedCategory === category ? 'default' : 'outline'}
                          onClick={() => setSelectedCategory(category)}
                          size="sm"
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Study Tips Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTips.map((tip, index) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg line-clamp-2">
                          {tip.title}
                        </CardTitle>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleBookmark(tip.id)}
                          className={bookmarkedItems.includes(tip.id) ? 'text-yellow-500' : ''}
                        >
                          <Bookmark className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getDifficultyColor(tip.difficulty)}>
                          {tip.difficulty}
                        </Badge>
                        <Badge variant="outline">{tip.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                        {tip.content}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {tip.readTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          {tip.rating}
                        </div>
                      </div>
                      
                      <Button className="w-full" size="sm">
                        Read More
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Study Planner Template', type: 'PDF', size: '2.3 MB' },
                { title: 'Exam Preparation Checklist', type: 'PDF', size: '1.1 MB' },
                { title: 'Time Management Worksheet', type: 'PDF', size: '1.8 MB' },
                { title: 'Stress Relief Audio Guide', type: 'MP3', size: '15.2 MB' },
                { title: 'Focus Music Playlist', type: 'Playlist', size: '2 hours' },
                { title: 'Study Group Guidelines', type: 'PDF', size: '900 KB' }
              ].map((resource, index) => (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {resource.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {resource.type} • {resource.size}
                          </p>
                        </div>
                      </div>
                      <Button className="w-full" size="sm">
                        Download
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bookmarks" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {studyTips
                .filter(tip => bookmarkedItems.includes(tip.id))
                .map((tip, index) => (
                  <motion.div
                    key={tip.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{tip.title}</CardTitle>
                        <Badge className={getDifficultyColor(tip.difficulty)}>
                          {tip.difficulty}
                        </Badge>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">
                          {tip.content}
                        </p>
                        <Button className="w-full" size="sm">
                          Read More
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              {bookmarkedItems.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <Bookmark className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No bookmarks yet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Bookmark study tips to access them quickly later
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentSupport;