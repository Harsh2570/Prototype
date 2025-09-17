import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useAppContext } from '../contexts/AppContext';

interface JournalEntry {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'journalEntries';

const Journal = () => {
  const { dispatch } = useAppContext();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed: JournalEntry[] = JSON.parse(saved);
      setEntries(parsed);
      if (parsed.length > 0) {
        const last = parsed[0];
        setActiveId(last.id);
        setTitle(last.title);
        setContent(last.content);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (!activeId) return;
      setEntries(prev => prev.map(e => e.id === activeId ? { ...e, title, content, updatedAt: new Date().toISOString() } : e));
    }, 400);
    return () => clearTimeout(handler);
  }, [title, content, activeId]);

  const createEntry = () => {
    const id = `${Date.now()}`;
    const now = new Date().toISOString();
    const newEntry: JournalEntry = { id, title: 'Untitled', content: '', createdAt: now, updatedAt: now };
    setEntries(prev => [newEntry, ...prev]);
    setActiveId(id);
    setTitle(newEntry.title);
    setContent('');
  };

  const selectEntry = (id: string) => {
    const e = entries.find(x => x.id === id);
    if (!e) return;
    setActiveId(id);
    setTitle(e.title);
    setContent(e.content);
  };

  const deleteEntry = (id: string) => {
    const next = entries.filter(e => e.id !== id);
    setEntries(next);
    if (activeId === id) {
      if (next.length > 0) {
        setActiveId(next[0].id);
        setTitle(next[0].title);
        setContent(next[0].content);
      } else {
        setActiveId(null);
        setTitle('');
        setContent('');
      }
    }
  };

  const insertSafetyTemplate = () => {
    const template = `Safety Plan\n\nWarning signs:\n- \n- \n- \n\nCoping strategies that help:\n- \n- \n- \n\nPeople and places for distraction:\n- \n- \n\nEmergency contacts:\n- Helpline: 112\n- Trusted person: \n\nMake my environment safer:\n- \n- \n`;
    setContent(prev => prev ? prev + "\n\n" + template : template);
  };

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Journal</CardTitle>
              <CardDescription>Date/time saved automatically</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full mb-4" onClick={createEntry}>New Entry</Button>
              <div className="space-y-2 max-h-[520px] overflow-y-auto">
                {entries.map((e) => (
                  <button
                    key={e.id}
                    onClick={() => selectEntry(e.id)}
                    className={`w-full text-left p-3 rounded-md border ${activeId===e.id? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800':'border-gray-200 dark:border-gray-700'}`}
                  >
                    <div className="text-sm font-medium truncate">{e.title || 'Untitled'}</div>
                    <div className="text-xs text-gray-500">{new Date(e.updatedAt).toLocaleString()}</div>
                  </button>
                ))}
                {entries.length===0 && (
                  <div className="text-sm text-gray-500">No entries yet. Create your first note.</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Edit Entry</CardTitle>
                <CardDescription>{activeId ? `Editing #${activeId}` : 'Select or create an entry'}</CardDescription>
              </div>
              {activeId && (
                <Button variant="destructive" size="sm" onClick={() => deleteEntry(activeId!)}>Delete</Button>
              )}
            </CardHeader>
            <CardContent className="space-y-3">
              <Input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
              <Textarea rows={18} placeholder="Write your thoughts..." value={content} onChange={(e)=>setContent(e.target.value)} />
              <div className="flex gap-2">
                <Button variant="outline" onClick={insertSafetyTemplate}>Insert Safety Plan Template</Button>
                <Button onClick={()=>dispatch({ type:'AWARD_XP', payload: 10 })}>Save (XP +10)</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Journal;






