import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Checkbox } from '../components/ui/checkbox';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';
import { 
  collegeScriptsDemo,
  peerSupportDemo,
  habitBuilderTasks,
  resourceLibraryDemo,
  communityForumsDemo
} from '../data/demoData';

const StudentSpace = () => {
  const [pomodoroMinutes, setPomodoroMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [habits, setHabits] = useState(habitBuilderTasks);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSecondsLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    setSecondsLeft(pomodoroMinutes * 60);
  }, [pomodoroMinutes]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const closeModal = () => setActiveModal(null);

  const toggleHabit = (id: string) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    ));
  };

  const { state } = useAppContext();
  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Student Space</h1>
          <p className="text-gray-600 dark:text-gray-400">Tools to study, connect, and grow</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Study Buddy</CardTitle>
              <CardDescription>Pomodoro timer + hydration reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Input type="number" min={5} max={60} value={pomodoroMinutes} onChange={(e)=>setPomodoroMinutes(parseInt(e.target.value||'25'))} className="w-24" />
                <span className="text-sm text-gray-600 dark:text-gray-400">minutes</span>
              </div>
              <div className="text-4xl font-mono text-center">{mm}:{ss}</div>
              <div className="flex gap-2">
                <Button onClick={()=>setRunning(true)} disabled={running || secondsLeft===0}>Start</Button>
                <Button variant="outline" onClick={()=>setRunning(false)}>Pause</Button>
                <Button variant="secondary" onClick={()=>setSecondsLeft(pomodoroMinutes*60)}>Reset</Button>
              </div>
              <p className="text-xs text-gray-500">Hydration tip: sip water every 25 minutes.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>College Scripts</CardTitle>
              <CardDescription>Polite replies for teachers/exam stress</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-700 dark:text-gray-300">Examples:</p>
              <ul className="list-disc pl-5 text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>"I appreciate the feedback. Could I get guidance on improving X?"</li>
                <li>"I'm feeling anxious about the exam. Are there practice sets I can try?"</li>
              </ul>
              <Button variant="outline" className="w-full" onClick={() => setActiveModal('college-scripts')}>Generate More</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Peer Support</CardTitle>
              <CardDescription>Anonymous Q&A among students</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Post questions in Community with "Anonymous" toggle.</p>
              <Button variant="outline" onClick={() => setActiveModal('peer-support')}>View Q&A</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Habit Builder</CardTitle>
              <CardDescription>Daily small goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {habits.map((habit) => (
                  <div key={habit.id} className="flex items-center space-x-2">
                    <Checkbox 
                      checked={habit.completed}
                      onCheckedChange={() => toggleHabit(habit.id)}
                    />
                    <span className={`text-sm ${habit.completed ? 'line-through text-gray-500' : ''}`}>
                      {habit.task}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resource Library</CardTitle>
              <CardDescription>Study hacks, stress relief content</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Browse Knowledge Hub for curated tips and guides.</p>
              <Button variant="outline" onClick={() => setActiveModal('resource-library')}>Browse Resources</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Forums</CardTitle>
              <CardDescription>Topic-specific student spaces</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Join threads on exams, productivity, and wellbeing.</p>
              <Button variant="outline" onClick={() => setActiveModal('community-forums')}>Join Discussion</Button>
            </CardContent>
          </Card>
        </div>

        {/* College Scripts Modal */}
        <Dialog open={activeModal === 'college-scripts'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>College Scripts</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Polite, professional responses for academic situations:</p>
              {collegeScriptsDemo.map((script, index) => (
                <div key={index} className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-300">"{script}"</p>
                </div>
              ))}
              <Button className="w-full">Generate More Scripts</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Peer Support Modal */}
        <Dialog open={activeModal === 'peer-support'} onOpenChange={closeModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Peer Support Q&A</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {peerSupportDemo.map((item, index) => (
                <div key={index} className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h3 className="font-semibold text-green-800 dark:text-green-300 mb-2">Q: {item.question}</h3>
                  <div className="space-y-2">
                    {item.answers.map((answer, answerIndex) => (
                      <div key={answerIndex} className="pl-4 border-l-2 border-green-300">
                        <p className="text-sm text-green-700 dark:text-green-400">A: {answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <Button className="w-full">Ask Anonymous Question</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Resource Library Modal */}
        <Dialog open={activeModal === 'resource-library'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Resource Library</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              {resourceLibraryDemo.map((resource, index) => (
                <div key={index} className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h3 className="font-semibold text-purple-800 dark:text-purple-300">{resource.title}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <Badge variant="outline">{resource.type}</Badge>
                    <span className="text-sm text-purple-600 dark:text-purple-400">{resource.duration}</span>
                  </div>
                  <Button size="sm" variant="outline" className="mt-2">Read Article</Button>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Community Forums Modal */}
        <Dialog open={activeModal === 'community-forums'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Community Forums</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              {communityForumsDemo.map((thread) => (
                <div key={thread.id} className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <h3 className="font-semibold text-orange-800 dark:text-orange-300 mb-1">{thread.title}</h3>
                  <div className="flex justify-between items-center text-sm">
                    <Badge variant="outline">{thread.category}</Badge>
                    <span className="text-orange-600 dark:text-orange-400">{thread.replies} replies</span>
                  </div>
                  <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">Last activity: {thread.lastActivity}</p>
                  <Button size="sm" variant="outline" className="mt-2">Join Thread</Button>
                </div>
              ))}
              <Button className="w-full">Start New Discussion</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default StudentSpace;