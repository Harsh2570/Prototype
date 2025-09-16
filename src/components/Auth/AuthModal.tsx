import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Shield, Building2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { useAppContext } from '../../contexts/AppContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<'choice' | 'anonymous' | 'verified' | 'organisation'>('choice');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [orgName, setOrgName] = useState('');
  const { dispatch } = useAppContext();

  const handleAnonymousLogin = () => {
    const anonymousUser = {
      id: `anon_${Date.now()}`,
      type: 'anonymous' as const,
      streak: 0,
      achievements: ['1'],
      joinedDate: new Date().toISOString(),
    };
    
    dispatch({ type: 'SET_USER', payload: anonymousUser });
    onClose();
  };

  const handleVerifiedLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const verifiedUser = {
      id: `verified_${Date.now()}`,
      type: 'verified' as const,
      email,
      name,
      streak: 0,
      achievements: ['1'],
      joinedDate: new Date().toISOString(),
    };
    
    dispatch({ type: 'SET_USER', payload: verifiedUser });
    onClose();
  };

  const handleOrganisationLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const orgUser = {
      id: `org_${Date.now()}`,
      type: 'organisation' as const,
      email,
      name,
      orgName,
      streak: 0,
      achievements: ['1'],
      joinedDate: new Date().toISOString(),
    };
    dispatch({ type: 'SET_USER', payload: orgUser });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="w-full max-w-md"
          >
            <Card>
              <CardHeader className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="absolute right-2 top-2"
                >
                  <X className="w-4 h-4" />
                </Button>
                
                {mode === 'choice' && (
                  <>
                    <CardTitle className="text-center">Welcome to MITRA</CardTitle>
                    <CardDescription className="text-center">
                      Choose how you'd like to access the platform
                    </CardDescription>
                  </>
                )}
                
                {mode === 'anonymous' && (
                  <>
                    <CardTitle className="text-center">Anonymous Access</CardTitle>
                    <CardDescription className="text-center">
                      Start your mental health journey privately
                    </CardDescription>
                  </>
                )}
                
                {mode === 'verified' && (
                  <>
                    <CardTitle className="text-center">Verified Access</CardTitle>
                    <CardDescription className="text-center">
                      Get personalized support with your account
                    </CardDescription>
                  </>
                )}
              </CardHeader>
              
              <CardContent>
                {mode === 'choice' && (
                  <div className="space-y-4">
                    <Button
                      onClick={() => setMode('anonymous')}
                      variant="outline"
                      className="w-full justify-start gap-3 h-12"
                    >
                      <User className="w-5 h-5" />
                      <div className="text-left">
                        <div className="font-medium">Continue Anonymously</div>
                        <div className="text-sm text-gray-600">Private and secure</div>
                      </div>
                    </Button>
                    
                    <Button
                      onClick={() => setMode('verified')}
                      className="w-full justify-start gap-3 h-12"
                    >
                      <Shield className="w-5 h-5" />
                      <div className="text-left">
                        <div className="font-medium">Verified Account</div>
                        <div className="text-sm opacity-90">Full features access</div>
                      </div>
                    </Button>

                    <Button
                      onClick={() => setMode('organisation')}
                      variant="secondary"
                      className="w-full justify-start gap-3 h-12"
                    >
                      <Building2 className="w-5 h-5" />
                      <div className="text-left">
                        <div className="font-medium">Organisation Login</div>
                        <div className="text-sm opacity-90">Colleges/NGOs dashboard (anonymized)</div>
                      </div>
                    </Button>
                  </div>
                )}
                
                {mode === 'anonymous' && (
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        Your privacy is protected. No personal information required.
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setMode('choice')}
                        className="flex-1"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={handleAnonymousLogin}
                        className="flex-1"
                      >
                        Continue
                      </Button>
                    </div>
                  </div>
                )}
                
                {mode === 'verified' && (
                  <form onSubmit={handleVerifiedLogin} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email / College ID</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setMode('choice')}
                        className="flex-1"
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1"
                      >
                        Sign In
                      </Button>
                    </div>
                  </form>
                )}

                {mode === 'organisation' && (
                  <form onSubmit={handleOrganisationLogin} className="space-y-4">
                    <div>
                      <Label htmlFor="orgName">Organisation Name</Label>
                      <Input
                        id="orgName"
                        type="text"
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Work Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setMode('choice')}
                        className="flex-1"
                      >
                        Back
                      </Button>
                      <Button type="submit" className="flex-1">
                        Continue
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;