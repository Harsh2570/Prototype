import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';
import { 
  meditationSessions,
  healingMusicOptions,
  dreamAnalysisDemo,
  creativeExpressionDemo,
  futureLetterExample,
  kindnessWallNotes,
  aiSafeSpaceDemo,
  roleplayModeDemo
} from '../data/demoData';

const SoulSpace = () => {
  const { state } = useAppContext();
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [creativeText, setCreativeText] = useState('');
  const [newKindnessNote, setNewKindnessNote] = useState('');

  const closeModal = () => setActiveModal(null);

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Soul Space</h1>
          <p className="text-gray-600 dark:text-gray-400">Meditation, music, and expressive tools</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Meditation & Breathing Coach</CardTitle>
              <CardDescription>Guided exercises</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" onClick={() => setActiveModal('meditation-coach')}>Start 3-min Breath</Button>
              <Button variant="outline" className="w-full" onClick={() => setActiveModal('meditation-coach')}>Start 5-min Calm</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Healing Music</CardTitle>
              <CardDescription>Calming sounds, playlists</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Play white noise, rain, or piano ambience.</p>
              <Button variant="outline" onClick={() => setActiveModal('healing-music')}>Play Rain</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dream Log Analyzer</CardTitle>
              <CardDescription>Suggest rituals from patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Log dreams and view suggested routines.</p>
              <Button variant="outline" onClick={() => setActiveModal('dream-analyzer')}>View Analysis</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Creative Expression</CardTitle>
              <CardDescription>Drawing, playlists, journaling</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" onClick={() => setActiveModal('creative-expression')}>Open Canvas</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Letter to Future Me</CardTitle>
              <CardDescription>Schedule self-reflection</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setActiveModal('future-letter')}>Schedule Letter</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kindness Wall</CardTitle>
              <CardDescription>Post anonymous kind notes</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" onClick={() => setActiveModal('kindness-wall')}>Add Note</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Safe Space</CardTitle>
              <CardDescription>Describe place → visualization</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => setActiveModal('ai-safe-space')}>Generate Scene</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Roleplay Mode</CardTitle>
              <CardDescription>Talk to AI as friend/coach</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" onClick={() => setActiveModal('roleplay-mode')}>Start Practice</Button>
            </CardContent>
          </Card>
        </div>

        {/* Meditation Coach Modal */}
        <Dialog open={activeModal === 'meditation-coach'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Meditation Coach</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              {meditationSessions.map((session, index) => (
                <div key={index} className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-green-800 dark:text-green-300">{session.title}</h3>
                      <p className="text-sm text-green-600 dark:text-green-400">{session.duration}</p>
                    </div>
                    <Button size="sm" variant="outline">▶ Play</Button>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Healing Music Modal */}
        <Dialog open={activeModal === 'healing-music'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Healing Music</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              {healingMusicOptions.map((music, index) => (
                <div key={index} className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium text-purple-800 dark:text-purple-300">{music.title}</h3>
                    <Button size="sm" variant="outline">🎵 Play</Button>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Dream Analyzer Modal */}
        <Dialog open={activeModal === 'dream-analyzer'} onOpenChange={closeModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Dream Log Analyzer</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {dreamAnalysisDemo.map((analysis) => (
                <div key={analysis.id} className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                  <h3 className="font-semibold text-indigo-800 dark:text-indigo-300 mb-2">{analysis.dream}</h3>
                  <div className="flex gap-1 mb-2">
                    {analysis.symbols.map((symbol, index) => (
                      <Badge key={index} variant="secondary">{symbol}</Badge>
                    ))}
                  </div>
                  <p className="text-sm text-indigo-700 dark:text-indigo-400">{analysis.suggestion}</p>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Creative Expression Modal */}
        <Dialog open={activeModal === 'creative-expression'} onOpenChange={closeModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Creative Expression</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea 
                placeholder={creativeExpressionDemo.placeholderText}
                value={creativeText}
                onChange={(e) => setCreativeText(e.target.value)}
                rows={8}
              />
              <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <h3 className="font-semibold text-orange-800 dark:text-orange-300 mb-2">Inspiration Playlist:</h3>
                <Button variant="outline" size="sm">🎵 {creativeExpressionDemo.playlist.title}</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Future Letter Modal */}
        <Dialog open={activeModal === 'future-letter'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Letter to Future Me</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">{futureLetterExample.title}</h3>
                <p className="text-blue-700 dark:text-blue-400 text-sm">{futureLetterExample.preview}</p>
                <Button variant="outline" size="sm" className="mt-2">Read Full Letter</Button>
              </div>
              <Button className="w-full">Write New Letter</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Kindness Wall Modal */}
        <Dialog open={activeModal === 'kindness-wall'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Kindness Wall</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Textarea 
                  placeholder="Write a kind note for someone..."
                  value={newKindnessNote}
                  onChange={(e) => setNewKindnessNote(e.target.value)}
                  rows={3}
                />
                <Button className="mt-2" onClick={() => {setNewKindnessNote(''); alert('Kind note posted!');}}>Post Anonymously</Button>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Recent Kind Notes:</h3>
                {kindnessWallNotes.map((note, index) => (
                  <div key={index} className="p-3 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
                    <p className="text-sm text-pink-800 dark:text-pink-300">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* AI Safe Space Modal */}
        <Dialog open={activeModal === 'ai-safe-space'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>AI Safe Space</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-gray-100 dark:bg-gray-800 h-48 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🌿</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Peaceful Garden Scene</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{aiSafeSpaceDemo.description}</p>
              <Button variant="outline" className="w-full">Generate New Scene</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Roleplay Mode Modal */}
        <Dialog open={activeModal === 'roleplay-mode'} onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Roleplay Mode</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {roleplayModeDemo.map((chat, index) => (
                <div key={index} className="p-3 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                  <Badge variant="outline" className="mb-2">{chat.role}</Badge>
                  <p className="text-sm text-teal-800 dark:text-teal-300">{chat.message}</p>
                </div>
              ))}
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Reply</Button>
                <Button variant="outline" size="sm">Switch Role</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default SoulSpace;


