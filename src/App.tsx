import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './contexts/AppContext';
import Navigation from './components/Layout/Navigation';
import Header from './components/Layout/Header';
import AuthModal from './components/Auth/AuthModal';
import Dashboard from './pages/Dashboard';
import ChatBot from './pages/ChatBot';
import MoodTracker from './pages/MoodTracker';
import KnowledgeHub from './pages/KnowledgeHub';
import EmergencySupport from './pages/EmergencySupport';
import StudentSupport from './pages/StudentSupport';
import OrgDashboard from './pages/OrgDashboard';
import StudentSpace from './pages/StudentSpace';
import SoulSpace from './pages/SoulSpace';
import EscapeTension from './pages/EscapeTension';
import SafetyPersonalization from './pages/SafetyPersonalization';
import CognitiveTools from './pages/CognitiveTools';
import MindBodySupport from './pages/MindBodySupport';
import SleepSupport from './pages/SleepSupport';
import FutureVision from './pages/FutureVision';
import BookSession from './pages/BookSession';
import Community from './pages/Community';
import Achievements from './pages/Achievements';
import Habits from './pages/Habits';
import Journal from './pages/Journal';
import MoodJournal from './pages/MoodJournal';

// Import demo data for initialization
import { demoChatMessages, achievements, habits } from './data/demoData';

function AppContent() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { state, dispatch } = useAppContext();

  useEffect(() => {
    // Initialize demo data if not present
    if (state.chatMessages.length === 0) {
      demoChatMessages.forEach(message => {
        dispatch({ type: 'ADD_CHAT_MESSAGE', payload: message });
      });
    }

    // Initialize achievements and habits
    if (state.achievements.length === 0) {
      dispatch({ type: 'LOAD_STATE', payload: { achievements, habits } });
    }

    // Show auth modal if no user
    if (!state.user) {
      setShowAuthModal(true);
    }
  }, [state.user, state.chatMessages.length, state.achievements.length, dispatch]);

  useEffect(() => {
    // Apply dark mode
    if (state.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.isDarkMode]);

  if (!state.user) {
    return (
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <Header />
      
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chat" element={<ChatBot />} />
        <Route path="/mood" element={<MoodTracker />} />
        <Route path="/knowledge" element={<KnowledgeHub />} />
        <Route path="/emergency" element={<EmergencySupport />} />
        <Route path="/student" element={<StudentSupport />} />
        <Route path="/student-space" element={<StudentSpace />} />
        <Route path="/soul-space" element={<SoulSpace />} />
        <Route path="/escape-tension" element={<EscapeTension />} />
        <Route path="/safety" element={<SafetyPersonalization />} />
        <Route path="/cognitive" element={<CognitiveTools />} />
        <Route path="/mind-body" element={<MindBodySupport />} />
        <Route path="/sleep" element={<SleepSupport />} />
        <Route path="/vision" element={<FutureVision />} />
        <Route path="/booking" element={<BookSession />} />
        <Route path="/community" element={<Community />} />
        <Route path="/gamification" element={<Achievements />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/mood-journal" element={<MoodJournal />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/org" element={<OrgDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}

export default App;