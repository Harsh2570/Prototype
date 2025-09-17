import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Phone, Clock, MapPin, Heart, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { emergencyContacts } from '../data/demoData';

const EmergencySupport = () => {
  const [showCrisisAlert, setShowCrisisAlert] = useState(true);

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Emergency Support
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            If you're in crisis or need immediate help, these resources are available 24/7
          </p>
        </motion.div>

        {/* Crisis Alert */}
        {showCrisisAlert && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Alert className="border-red-200 bg-red-50 dark:bg-red-900/20">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800 dark:text-red-200">
                <div className="flex items-center justify-between">
                  <span>
                    <strong>Crisis Alert:</strong> If you're having thoughts of self-harm or suicide, 
                    please reach out immediately. You are not alone.
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowCrisisAlert(false)}
                    className="text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40"
                  >
                    ×
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        {/* Emergency Contacts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Emergency Helplines
              </CardTitle>
              <CardDescription>
                Professional support available when you need it most
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emergencyContacts.map((contact, index) => (
                  <motion.div
                    key={contact.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
                          {contact.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {contact.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                            <Clock className="w-4 h-4" />
                            {contact.hours}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <a href={`tel:${contact.phone}`}>
                          <Button className="bg-red-600 hover:bg-red-700 text-white">
                            <Phone className="w-4 h-4 mr-2" />
                            {contact.phone}
                          </Button>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Immediate Help */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  If You're in Crisis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Call emergency services (112) if in immediate danger</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Contact one of the helplines above</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Go to your nearest emergency room</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Reach out to a trusted friend or family member</span>
                  </li>
                </ul>
                <a href="tel:112">
                  <Button variant="destructive" className="w-full mt-4">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Emergency Services
                  </Button>
                </a>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-500" />
                  Safety Plan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Identify your personal warning signs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span>List coping strategies that have helped before</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Have emergency contact numbers readily available</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Remove access to means of self-harm</span>
                  </li>
                </ul>
                <a href="/journal">
                  <Button
                    variant="outline"
                    className="w-full mt-4"
                  >
                    Create Safety Plan
                  </Button>
                </a>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Quick Coping Techniques */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-0">
            <CardHeader>
              <CardTitle>Quick Coping Techniques</CardTitle>
              <CardDescription>
                Try these techniques while waiting for professional help
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Heart className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold mb-2">4-7-8 Breathing</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Breathe in for 4, hold for 7, exhale for 8. Repeat 3 times.
                  </p>
                </div>

                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold mb-2">5-4-3-2-1 Grounding</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Notice 5 things you see, 4 you hear, 3 you touch, 2 you smell, 1 you taste.
                  </p>
                </div>

                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Phone className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Reach Out</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Call someone you trust or use our chat support feature.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default EmergencySupport;