import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Input } from '../components/ui/input';
import { useAppContext } from '../contexts/AppContext';

interface MoodEntryLocal {
  id: string;
  date: string; // yyyy-mm-dd
  mood: number; // 1-5
  note: string;
  savedAt: string;
}

const STORAGE_KEY = 'moodJournalEntries';

const MoodJournal = () => {
  const { dispatch } = useAppContext();
  const [entries, setEntries] = useState<MoodEntryLocal[]>([]);
  const today = new Date();
  const todayKey = today.toISOString().slice(0,10);
  const [selectedDate, setSelectedDate] = useState<string>(todayKey);
  const current = useMemo(() => entries.find(e => e.date === selectedDate) || { id: '', date: selectedDate, mood: 3, note: '', savedAt: '' }, [entries, selectedDate]);
  const [mood, setMood] = useState<number>(current.mood);
  const [note, setNote] = useState<string>(current.note);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  useEffect(() => {
    setMood(current.mood);
    setNote(current.note);
  }, [current.date]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const save = () => {
    const id = current.id || `${Date.now()}`;
    const newEntry: MoodEntryLocal = { id, date: selectedDate, mood, note, savedAt: new Date().toISOString() };
    setEntries(prev => {
      const others = prev.filter(e => e.date !== selectedDate);
      return [newEntry, ...others].sort((a,b) => b.date.localeCompare(a.date));
    });
    dispatch({ type: 'ADD_MOOD', payload: { id, date: selectedDate, mood, note } });
  };

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Mood Journal</CardTitle>
              <CardDescription>Daily entries with saved date & time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Input type="date" value={selectedDate} onChange={(e)=>setSelectedDate(e.target.value)} />
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(v => (
                    <Button key={v} variant={mood===v ? 'default' : 'outline'} onClick={()=>setMood(v)}>{v}</Button>
                  ))}
                </div>
                <Textarea rows={10} placeholder="Write today's diary entry..." value={note} onChange={(e)=>setNote(e.target.value)} />
                <Button onClick={save}>Save Entry</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Saved Entries</CardTitle>
              <CardDescription>Click a date to view or edit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {entries.map(e => (
                  <button key={e.id} onClick={()=>setSelectedDate(e.date)} className={`text-left p-3 rounded-md border ${selectedDate===e.date ? 'border-blue-300 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'}`}>
                    <div className="font-medium">{new Date(e.date).toLocaleDateString()}</div>
                    <div className="text-sm text-gray-500">Mood: {e.mood} • Saved {new Date(e.savedAt).toLocaleString()}</div>
                    <div className="text-sm line-clamp-2 mt-1 text-gray-700 dark:text-gray-300">{e.note || '—'}</div>
                  </button>
                ))}
                {entries.length===0 && (
                  <div className="text-sm text-gray-500">No entries yet. Select a date and save your first entry.</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MoodJournal;






