import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';
import { demoSleepLog, demoDreamEntries, sleepSOSContent } from '../data/demoData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const SleepSupport = () => {
  const { state } = useAppContext();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const closeModal = () => setActiveModal(null);

  const chartData = demoDreamEntries.map(entry => ({
    date: entry.date,
    stress: entry.stressLevel,
    sleep: entry.sleepQuality
  }));

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Sleep Support</h1>
          <p className="text-gray-600 dark:text-gray-400">Track sleep, analyze dreams, calm nights</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Sleep Tracker</CardTitle>
              <CardDescription>Log quality & dreams</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => setActiveModal('sleep-tracker')}>Open Tracker</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dream Timeline</CardTitle>
              <CardDescription>Link trends with stress</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={() => setActiveModal('dream-timeline')}>View Timeline</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sleep SOS</CardTitle>
              <CardDescription>Quick calming tools</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => setActiveModal('sleep-sos')}>Open SOS</Button>
            </CardContent>
          </Card>
        </div>

        {/* Sleep Tracker Modal */}
        <Dialog open={activeModal === 'sleep-tracker'} onOpenChange={closeModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Sleep Log</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {demoSleepLog.map((entry, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <div className="font-semibold">{entry.date}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {entry.hoursSlept}h sleep • Quality: {entry.quality}/5
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant={entry.dreams ? "default" : "secondary"}>
                      {entry.dreams ? "Dreams" : "No Dreams"}
                    </Badge>
                    <Badge variant={entry.quality >= 4 ? "default" : entry.quality >= 3 ? "secondary" : "destructive"}>
                      {entry.quality >= 4 ? "Good" : entry.quality >= 3 ? "Fair" : "Poor"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Dream Timeline Modal */}
        <Dialog open={activeModal === 'dream-timeline'} onOpenChange={closeModal}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Dream Timeline & Stress Analysis</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Bar dataKey="stress" fill="#ef4444" name="Stress Level" />
                    <Bar dataKey="sleep" fill="#22c55e" name="Sleep Quality" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Recent Dream Entries:</h3>
                {demoDreamEntries.map((dream) => (
                  <div key={dream.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{dream.title}</h4>
                      <span className="text-sm text-gray-500">{dream.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{dream.content}</p>
                    <div className="flex gap-2">
                      <Badge variant="outline">Stress: {dream.stressLevel}/10</Badge>
                      <Badge variant="outline">Sleep: {dream.sleepQuality}/5</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Sleep SOS Modal */}
        <Dialog open={activeModal === 'sleep-sos'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Sleep SOS - Quick Calming</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {sleepSOSContent.calmingText}
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Calming Audio:</h3>
                <div className="space-y-2">
                  {sleepSOSContent.audioLinks.map((audio, index) => (
                    <Button key={index} variant="outline" className="w-full justify-start">
                      🎵 {audio.title}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default SleepSupport;


