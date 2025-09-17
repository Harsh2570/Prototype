import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Send, CheckCircle, Clock, Users, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';

const FutureVision = () => {
  const [ideaTitle, setIdeaTitle] = useState('');
  const [ideaDescription, setIdeaDescription] = useState('');
  const [submittedIdea, setSubmittedIdea] = useState(false);

  const roadmapItems = [
    {
      id: 1,
      title: 'AI-Powered Mood Analysis',
      description: 'Advanced sentiment analysis to provide personalized insights',
      status: 'completed',
      quarter: 'Q1 2024',
      progress: 100
    },
    {
      id: 2,
      title: 'Peer Support Groups',
      description: 'Moderated group sessions for students with similar challenges',
      status: 'in-progress',
      quarter: 'Q2 2024',
      progress: 75
    },
    {
      id: 3,
      title: 'Virtual Reality Therapy',
      description: 'Immersive VR environments for anxiety and stress relief',
      status: 'in-progress',
      quarter: 'Q2 2024',
      progress: 45
    },
    {
      id: 4,
      title: 'Mobile App Launch',
      description: 'Native iOS and Android applications with offline support',
      status: 'planned',
      quarter: 'Q3 2024',
      progress: 20
    },
    {
      id: 5,
      title: 'Integration with College Systems',
      description: 'Seamless integration with existing student information systems',
      status: 'planned',
      quarter: 'Q3 2024',
      progress: 10
    },
    {
      id: 6,
      title: 'Advanced Analytics Dashboard',
      description: 'Comprehensive insights for counselors and administrators',
      status: 'planned',
      quarter: 'Q4 2024',
      progress: 5
    }
  ];

  const communityIdeas = [
    {
      id: 1,
      title: 'Study Buddy Matching System',
      description: 'Algorithm to match students with similar study goals and schedules',
      author: 'Anonymous Student',
      votes: 42,
      status: 'Under Review',
      category: 'Academic Support'
    },
    {
      id: 2,
      title: 'Mindfulness Reminders',
      description: 'Smart notifications for breathing exercises and mental health breaks',
      author: 'Sarah M.',
      votes: 38,
      status: 'In Development',
      category: 'Wellness'
    },
    {
      id: 3,
      title: 'Anonymous Confession Wall',
      description: 'Safe space for students to share struggles without judgment',
      author: 'Alex K.',
      votes: 35,
      status: 'Under Review',
      category: 'Community'
    },
    {
      id: 4,
      title: 'Career Counseling Integration',
      description: 'Connect mental health support with career guidance services',
      author: 'Priya S.',
      votes: 29,
      status: 'Planned',
      category: 'Career'
    }
  ];

  const handleIdeaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaTitle.trim() || !ideaDescription.trim()) return;
    
    setSubmittedIdea(true);
    setTimeout(() => {
      setIdeaTitle('');
      setIdeaDescription('');
      setSubmittedIdea(false);
    }, 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'in-progress': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'planned': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getIdeaStatusColor = (status: string) => {
    switch (status) {
      case 'In Development': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Under Review': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'Planned': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400';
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
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Future Vision
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Explore our roadmap and contribute your ideas to shape the future of mental health support
          </p>
        </motion.div>

        {/* Development Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Development Roadmap
              </CardTitle>
              <CardDescription>
                Track our progress and upcoming features
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {roadmapItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="relative"
                  >
                    {index < roadmapItems.length - 1 && (
                      <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200 dark:bg-gray-700" />
                    )}
                    
                    <div className="flex gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        item.status === 'completed' 
                          ? 'bg-green-100 dark:bg-green-900/20' 
                          : item.status === 'in-progress'
                          ? 'bg-blue-100 dark:bg-blue-900/20'
                          : 'bg-gray-100 dark:bg-gray-900/20'
                      }`}>
                        {item.status === 'completed' ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <div className={`w-3 h-3 rounded-full ${
                            item.status === 'in-progress' ? 'bg-blue-600' : 'bg-gray-400'
                          }`} />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {item.title}
                          </h3>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status.replace('-', ' ')}
                          </Badge>
                          <Badge variant="outline">{item.quarter}</Badge>
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-400 mb-3">
                          {item.description}
                        </p>
                        
                        <div className="flex items-center gap-3">
                          <Progress value={item.progress} className="flex-1 h-2" />
                          <span className="text-sm text-gray-600 dark:text-gray-400 min-w-12">
                            {item.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Idea Submission */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Submit Your Idea
                </CardTitle>
                <CardDescription>
                  Help us improve by sharing your suggestions
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submittedIdea ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Thank you for your idea!
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      We'll review your suggestion and get back to you soon.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleIdeaSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Idea Title
                      </label>
                      <Input
                        value={ideaTitle}
                        onChange={(e) => setIdeaTitle(e.target.value)}
                        placeholder="What's your idea?"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <Textarea
                        value={ideaDescription}
                        onChange={(e) => setIdeaDescription(e.target.value)}
                        placeholder="Describe your idea in detail..."
                        rows={4}
                        required
                      />
                    </div>
                    
                    <Button type="submit" className="w-full">
                      <Send className="w-4 h-4 mr-2" />
                      Submit Idea
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Community Ideas */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Community Ideas
                </CardTitle>
                <CardDescription>
                  Popular suggestions from our community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {communityIdeas.map((idea, index) => (
                    <motion.div
                      key={idea.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {idea.title}
                        </h4>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="text-blue-600">
                            <Star className="w-4 h-4 mr-1" />
                            {idea.votes}
                          </Button>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        {idea.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{idea.category}</Badge>
                          <Badge className={getIdeaStatusColor(idea.status)}>
                            {idea.status}
                          </Badge>
                        </div>
                        <span className="text-xs text-gray-500">
                          by {idea.author}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-0">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Our Vision for 2025
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto">
                  To create a comprehensive, accessible, and culturally sensitive mental health platform 
                  that empowers every student to thrive academically and personally. We envision a future 
                  where mental health support is seamlessly integrated into the educational experience, 
                  breaking down barriers and stigma while fostering a supportive community.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default FutureVision;