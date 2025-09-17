import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';

const SafetyPersonalization = () => {
  const { state } = useAppContext();
  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('page.safety.title', state.language)}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t('page.safety.subtitle', state.language)}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Symptom Triggers</CardTitle>
              <CardDescription>Auto breathing on panic</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Enable Detection</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Safe Words</CardTitle>
              <CardDescription>Set calming triggers</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Set Safe Word</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Emergency Plan</CardTitle>
              <CardDescription>Helplines + strategies</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Manage Plan</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SafetyPersonalization;


