import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { BarChart3, Users, Shield, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const OrgDashboard = () => {
  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Organisation Dashboard</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Anonymized wellness insights for Colleges/NGOs</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[{ label: 'Active Users', value: '1,248', Icon: Users, color: 'from-purple-500 to-pink-500' },
            { label: 'Avg. Mood (7d)', value: '6.8/10', Icon: Activity, color: 'from-green-500 to-teal-500' },
            { label: 'Help Requests', value: '132', Icon: Shield, color: 'from-amber-500 to-orange-500' },
            { label: 'Forum Engagement', value: '2.4k', Icon: BarChart3, color: 'from-blue-500 to-indigo-500' }].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center`}>
                    <stat.Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Mood Distribution (Last 30 days)</CardTitle>
              <CardDescription>Anonymized aggregation across your institution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-56 grid grid-cols-10 gap-2 items-end">
                {[5,9,12,18,22,26,20,14,9,6].map((h,i)=>(
                  <div key={i} className="bg-blue-500/70 dark:bg-blue-400/50 rounded" style={{height: `${h * 6}px`}} />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Topics in Community</CardTitle>
              <CardDescription>Trending themes without identifying users</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                {['Exam stress', 'Sleep issues', 'Relationships', 'Career choices', 'Productivity'].map((t)=>(
                  <li key={t} className="flex items-center justify-between">
                    <span>{t}</span>
                    <span className="text-gray-500">{Math.floor(Math.random()*200)+80}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrgDashboard;



