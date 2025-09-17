import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';

const MindBodySupport = () => {
  const { state } = useAppContext();
  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('page.mindbody.title', state.language)}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t('page.mindbody.subtitle', state.language)}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Movement Tracker</CardTitle>
              <CardDescription>Stretch/exercise reminders</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Schedule Stretch</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Symptom Tracker</CardTitle>
              <CardDescription>Logs + AI reassurance</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Open Tracker</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MindBodySupport;


