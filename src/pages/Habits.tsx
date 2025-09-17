import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Flame } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAppContext } from '../contexts/AppContext';

const Habits = () => {
  const { state, dispatch } = useAppContext();

  const handleComplete = (id: string) => {
    dispatch({ type: 'COMPLETE_HABIT', payload: id });
    dispatch({ type: 'AWARD_XP', payload: 10 });
  };

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-4xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
              <CheckSquare className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Habit Builder</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Build consistency with small daily actions</p>
        </motion.div>

        <div className="space-y-4">
          {state.habits.map((habit) => (
            <Card key={habit.id} className={habit.completed ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10' : ''}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{habit.title}</CardTitle>
                <CardDescription>{habit.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between pt-0">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Flame className="w-4 h-4 text-orange-500" />
                  Streak: {habit.streak} days
                </div>
                <Button
                  size="sm"
                  variant={habit.completed ? 'secondary' : 'default'}
                  onClick={() => handleComplete(habit.id)}
                >
                  {habit.completed ? 'Completed' : 'Mark Complete'}
                </Button>
              </CardContent>
            </Card>
          ))}
          {state.habits.length === 0 && (
            <Card>
              <CardContent className="p-6 text-center text-gray-600 dark:text-gray-400">No habits yet.</CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Habits;






