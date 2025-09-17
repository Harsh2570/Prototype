import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, TrendingUp, Heart, Smile, Frown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { useAppContext } from '../contexts/AppContext';
import { demoMoods } from '../data/demoData';

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const { state, dispatch } = useAppContext();

  const moodEmojis = [
    { value: 1, emoji: '😢', label: 'Very Sad', color: 'text-red-500' },
    { value: 2, emoji: '😞', label: 'Sad', color: 'text-orange-500' },
    { value: 3, emoji: '😐', label: 'Neutral', color: 'text-yellow-500' },
    { value: 4, emoji: '😊', label: 'Happy', color: 'text-green-500' },
    { value: 5, emoji: '🤗', label: 'Very Happy', color: 'text-emerald-500' },
  ];

  // Use demo data if no real data exists
  const moodData = state.moods.length > 0 ? state.moods : demoMoods;

  // Prepare chart data
  const chartData = moodData
    .slice(-7)
    .map(mood => ({
      date: new Date(mood.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      mood: mood.mood,
      fullDate: mood.date,
    }))
    .sort((a, b) => new Date(a.fullDate).getTime() - new Date(b.fullDate).getTime());

  const handleMoodSubmit = () => {
    if (selectedMood === null) return;

    const newMood = {
      id: `${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      mood: selectedMood,
      note: note.trim() || undefined,
    };

    dispatch({ type: 'ADD_MOOD', payload: newMood });
    setSelectedMood(null);
    setNote('');
  };

  const averageMood = moodData.reduce((sum, mood) => sum + mood.mood, 0) / moodData.length;

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Mood Tracker
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your daily emotions and see patterns over time
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mood Entry */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  How are you feeling today?
                </CardTitle>
                <CardDescription>
                  Select your current mood and add a note
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mood Selection */}
                <div className="space-y-4">
                  {moodEmojis.map((mood) => (
                    <motion.button
                      key={mood.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedMood(mood.value)}
                      className={`w-full p-4 rounded-xl border-2 transition-all ${
                        selectedMood === mood.value
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{mood.emoji}</span>
                        <div className="text-left">
                          <div className="font-medium text-gray-900 dark:text-white">
                            {mood.label}
                          </div>
                          <div className={`text-sm ${mood.color}`}>
                            Rating: {mood.value}/5
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Note */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Add a note (optional)
                  </label>
                  <Textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="What's contributing to your mood today?"
                    rows={3}
                  />
                </div>

                <Button
                  onClick={handleMoodSubmit}
                  disabled={selectedMood === null}
                  className="w-full"
                >
                  Save Mood Entry
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Mood Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  7-Day Mood Trend
                </CardTitle>
                <CardDescription>
                  Your mood patterns over the last week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} />
                      <Tooltip
                        labelFormatter={(label) => `Date: ${label}`}
                        formatter={(value: number) => [
                          `${moodEmojis.find(m => m.value === value)?.emoji} ${moodEmojis.find(m => m.value === value)?.label}`,
                          'Mood'
                        ]}
                      />
                      <Line
                        type="monotone"
                        dataKey="mood"
                        stroke="#3B82F6"
                        strokeWidth={3}
                        dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Mood Stats */}
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {averageMood.toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Average Mood
                    </div>
                  </div>
                  
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {moodData.filter(m => m.mood >= 4).length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Happy Days
                    </div>
                  </div>
                  
                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {moodData.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Total Entries
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Entries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Recent Mood Entries
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {moodData.slice(0, 5).map((moodEntry) => {
                  const moodInfo = moodEmojis.find(m => m.value === moodEntry.mood);
                  return (
                    <div
                      key={moodEntry.id}
                      className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <span className="text-2xl">{moodInfo?.emoji}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {moodInfo?.label}
                          </span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {new Date(moodEntry.date).toLocaleDateString()}
                          </span>
                        </div>
                        {moodEntry.note && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {moodEntry.note}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default MoodTracker;