import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Star, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { counselors } from '../data/demoData';

const BookSession = () => {
  const [step, setStep] = useState(1);
  const [selectedCounselor, setSelectedCounselor] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [sessionType, setSessionType] = useState<'individual' | 'group' | null>(null);
  const [concerns, setConcerns] = useState('');
  const [bookingComplete, setBookingComplete] = useState(false);

  const availableDates = [
    '2024-01-20',
    '2024-01-21',
    '2024-01-22',
    '2024-01-23',
    '2024-01-24',
    '2024-01-25',
    '2024-01-26'
  ];

  const availableTimes = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM'
  ];

  const sessionTypes = [
    {
      type: 'individual' as const,
      title: 'Individual Session',
      description: 'One-on-one counseling session',
      duration: '50 minutes',
      price: 'Free for students'
    },
    {
      type: 'group' as const,
      title: 'Group Session',
      description: 'Small group therapy session',
      duration: '90 minutes',
      price: 'Free for students'
    }
  ];

  const handleBooking = () => {
    setBookingComplete(true);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return sessionType !== null;
      case 2: return selectedCounselor !== null;
      case 3: return selectedDate !== null && selectedTime !== null;
      case 4: return true;
      default: return false;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (bookingComplete) {
    return (
      <div className="p-6 lg:ml-64">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Card>
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Session Booked Successfully!
                </h1>
                
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
                  <div className="space-y-3 text-left">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Session Type:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {sessionType === 'individual' ? 'Individual Session' : 'Group Session'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Counselor:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {counselors.find(c => c.id === selectedCounselor)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Date:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {selectedDate && formatDate(selectedDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Time:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {selectedTime}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  You'll receive a confirmation email with session details and a calendar invite.
                </p>
                
                <div className="flex gap-3">
                  <Button onClick={() => {
                    setBookingComplete(false);
                    setStep(1);
                    setSelectedCounselor(null);
                    setSelectedDate(null);
                    setSelectedTime(null);
                    setSessionType(null);
                    setConcerns('');
                  }}>
                    Book Another Session
                  </Button>
                  <Button variant="outline">
                    View My Appointments
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Book a Session
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Schedule a counseling session with our qualified professionals
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          {[1, 2, 3, 4].map((stepNumber) => (
            <div key={stepNumber} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= stepNumber 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}>
                {stepNumber}
              </div>
              {stepNumber < 4 && (
                <div className={`w-12 h-0.5 ${
                  step > stepNumber ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && 'Choose Session Type'}
              {step === 2 && 'Select Counselor'}
              {step === 3 && 'Pick Date & Time'}
              {step === 4 && 'Additional Information'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Select the type of counseling session you prefer'}
              {step === 2 && 'Choose from our available counselors'}
              {step === 3 && 'Select your preferred date and time'}
              {step === 4 && 'Provide any additional information about your concerns'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Step 1: Session Type */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {sessionTypes.map((type) => (
                  <motion.div
                    key={type.type}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card 
                      className={`cursor-pointer transition-all ${
                        sessionType === type.type 
                          ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSessionType(type.type)}
                    >
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {type.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {type.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <Badge variant="outline">{type.duration}</Badge>
                          <span className="text-sm font-medium text-green-600">
                            {type.price}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Step 2: Counselor Selection */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {counselors.map((counselor) => (
                  <motion.div
                    key={counselor.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card 
                      className={`cursor-pointer transition-all ${
                        selectedCounselor === counselor.id 
                          ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                          : 'hover:shadow-md'
                      } ${!counselor.available ? 'opacity-50' : ''}`}
                      onClick={() => counselor.available && setSelectedCounselor(counselor.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <img 
                            src={counselor.image} 
                            alt={counselor.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {counselor.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {counselor.specialization}
                            </p>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span className="text-sm">{counselor.rating}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">{counselor.experience}</span>
                          </div>
                          <Badge 
                            variant={counselor.available ? "default" : "secondary"}
                            className="w-full justify-center"
                          >
                            {counselor.available ? 'Available' : 'Busy'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Step 3: Date & Time Selection */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Select Date
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {availableDates.map((date) => (
                      <Button
                        key={date}
                        variant={selectedDate === date ? "default" : "outline"}
                        onClick={() => setSelectedDate(date)}
                        className="h-auto p-3 flex flex-col"
                      >
                        <span className="text-xs">
                          {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
                        </span>
                        <span className="text-sm font-medium">
                          {new Date(date).getDate()}
                        </span>
                      </Button>
                    ))}
                  </div>
                </div>

                {selectedDate && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Select Time
                    </h3>
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                      {availableTimes.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          onClick={() => setSelectedTime(time)}
                          size="sm"
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 4: Additional Information */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    What would you like to discuss? (Optional)
                  </label>
                  <Textarea
                    value={concerns}
                    onChange={(e) => setConcerns(e.target.value)}
                    placeholder="Share any specific concerns or topics you'd like to address..."
                    rows={4}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    This information helps your counselor prepare for the session
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Session Summary
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Type:</span>
                      <span className="text-gray-900 dark:text-white">
                        {sessionType === 'individual' ? 'Individual Session' : 'Group Session'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Counselor:</span>
                      <span className="text-gray-900 dark:text-white">
                        {counselors.find(c => c.id === selectedCounselor)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Date:</span>
                      <span className="text-gray-900 dark:text-white">
                        {selectedDate && formatDate(selectedDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Time:</span>
                      <span className="text-gray-900 dark:text-white">{selectedTime}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {step < 4 ? (
                <Button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleBooking}
                  disabled={!canProceed()}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Session
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BookSession;