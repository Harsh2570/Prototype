import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';
import { 
  demoJournalEntries, 
  intrusiveThoughtDemo, 
  groundingExercise, 
  sleepCompanionDemo,
  loopBreakerMessages,
  bodyReassuranceSymptoms,
  distractionGames
} from '../data/demoData';

const EscapeTension = () => {
  const { state } = useAppContext();
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [journalText, setJournalText] = useState('');
  const [currentMessage, setCurrentMessage] = useState('');

  const closeModal = () => setActiveModal(null);

  const getRandomMessage = () => {
    const randomIndex = Math.floor(Math.random() * loopBreakerMessages.length);
    setCurrentMessage(loopBreakerMessages[randomIndex]);
    setActiveModal('loop-breaker');
  };

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Escape Tension</h1>
          <p className="text-gray-600 dark:text-gray-400">Quick relief tools and safe distractions</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Journaling Dump</CardTitle>
              <CardDescription>Write & lock away thoughts</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => setActiveModal('journaling-dump')}>Open Journal</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Intrusive Thought Buster</CardTitle>
              <CardDescription>Reframe obsessive loops</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={() => setActiveModal('thought-buster')}>Get Reframe</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Grounding Tools</CardTitle>
              <CardDescription>5-4-3-2-1 senses</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => setActiveModal('grounding-tools')}>Start Grounding</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sleep Companion</CardTitle>
              <CardDescription>Night journaling + audios</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={() => setActiveModal('sleep-companion')}>Open Sleep Tools</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Loop Breaker Button</CardTitle>
              <CardDescription>Random distraction</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={getRandomMessage}>Surprise Me</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Body Reassurance</CardTitle>
              <CardDescription>Explain harmless symptoms</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" className="w-full" onClick={() => setActiveModal('body-reassurance')}>Learn More</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distraction Vault</CardTitle>
              <CardDescription>Mini-games, art, fun tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => setActiveModal('distraction-vault')}>Open Vault</Button>
            </CardContent>
          </Card>
        </div>

        {/* Journaling Dump Modal */}
        <Dialog open={activeModal === 'journaling-dump'} onOpenChange={closeModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Journaling Dump</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea 
                placeholder="Write your thoughts here... let it all out, then lock it away."
                value={journalText}
                onChange={(e) => setJournalText(e.target.value)}
                rows={6}
              />
              <Button onClick={() => {setJournalText(''); alert('Entry saved and locked away!');}}>Lock Away Thoughts</Button>
              <div className="space-y-3">
                <h3 className="font-semibold">Past Entries:</h3>
                {demoJournalEntries.map((entry) => (
                  <div key={entry.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-sm text-gray-500 mb-1">{entry.date}</div>
                    <p className="text-sm">{entry.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Intrusive Thought Buster Modal */}
        <Dialog open={activeModal === 'thought-buster'} onOpenChange={closeModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Intrusive Thought Buster</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <h3 className="font-semibold text-red-800 dark:text-red-300 mb-2">Intrusive Thought:</h3>
                <p className="text-red-700 dark:text-red-400">{intrusiveThoughtDemo.thought}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-800 dark:text-green-300 mb-2">AI Reframe:</h3>
                <p className="text-green-700 dark:text-green-400">{intrusiveThoughtDemo.reframe}</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Grounding Tools Modal */}
        <Dialog open={activeModal === 'grounding-tools'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{groundingExercise.title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              {groundingExercise.steps.map((step, index) => (
                <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm">{step}</p>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Sleep Companion Modal */}
        <Dialog open={activeModal === 'sleep-companion'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Sleep Companion</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Night Log:</h3>
                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm">{sleepCompanionDemo.nightLog}</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Meditation Audio:</h3>
                <Button variant="outline" className="w-full justify-start">
                  🧘 {sleepCompanionDemo.meditationAudio.title}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Loop Breaker Modal */}
        <Dialog open={activeModal === 'loop-breaker'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Loop Breaker</DialogTitle>
            </DialogHeader>
            <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg text-center">
              <p className="text-lg font-medium text-gray-800 dark:text-gray-200">{currentMessage}</p>
            </div>
            <Button onClick={getRandomMessage} className="w-full mt-4">Get Another Message</Button>
          </DialogContent>
        </Dialog>

        {/* Body Reassurance Modal */}
        <Dialog open={activeModal === 'body-reassurance'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Body Reassurance</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {bodyReassuranceSymptoms.map((item, index) => (
                <div key={index} className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">{item.symptom}</h3>
                  <p className="text-blue-700 dark:text-blue-400 text-sm">{item.explanation}</p>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Distraction Vault Modal */}
        <Dialog open={activeModal === 'distraction-vault'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Distraction Vault</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              {distractionGames.map((game, index) => (
                <div key={index} className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h3 className="font-semibold text-purple-800 dark:text-purple-300">{game.title}</h3>
                  <p className="text-purple-700 dark:text-purple-400 text-sm mb-2">{game.description}</p>
                  <Button variant="outline" size="sm">Play Game</Button>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default EscapeTension;


