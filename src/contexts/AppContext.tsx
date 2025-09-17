import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, MoodEntry, ChatMessage, Achievement, Habit, VirtualPet, PetStage } from '../types';

interface AppState {
  user: User | null;
  isDarkMode: boolean;
  language: 'en' | 'hi' | 'bn' | 'mr' | 'te' | 'ta' | 'gu' | 'pa' | 'kn' | 'ml';
  moods: MoodEntry[];
  chatMessages: ChatMessage[];
  achievements: Achievement[];
  habits: Habit[];
  loading: boolean;
  xp?: number;
  level?: number;
  pet?: VirtualPet | null;
  isMobileMenuOpen: boolean;
}

type AppAction =
  | { type: 'SET_USER'; payload: User }
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_LANGUAGE'; payload: AppState['language'] }
  | { type: 'ADD_MOOD'; payload: MoodEntry }
  | { type: 'ADD_CHAT_MESSAGE'; payload: ChatMessage }
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: string }
  | { type: 'COMPLETE_HABIT'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'LOAD_STATE'; payload: Partial<AppState> }
  | { type: 'AWARD_XP'; payload: number }
  | { type: 'SET_PET'; payload: VirtualPet }
  | { type: 'RENAME_PET'; payload: string }
  | { type: 'TOGGLE_MOBILE_MENU' };

const initialState: AppState = {
  user: null,
  isDarkMode: false,
  language: 'en',
  moods: [],
  chatMessages: [],
  achievements: [],
  habits: [],
  loading: false,
  xp: 0,
  level: 1,
  pet: null,
  isMobileMenuOpen: false,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({ state: initialState, dispatch: () => null });

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'TOGGLE_THEME':
      return { ...state, isDarkMode: !state.isDarkMode };
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    case 'ADD_MOOD':
      return { ...state, moods: [...state.moods, action.payload] };
    case 'ADD_CHAT_MESSAGE':
      return { ...state, chatMessages: [...state.chatMessages, action.payload] };
    case 'UNLOCK_ACHIEVEMENT':
      return {
        ...state,
        achievements: state.achievements.map(achievement =>
          achievement.id === action.payload
            ? { ...achievement, unlocked: true, unlockedAt: new Date().toISOString() }
            : achievement
        ),
      };
    case 'COMPLETE_HABIT':
      return {
        ...state,
        habits: state.habits.map(habit =>
          habit.id === action.payload
            ? { ...habit, completed: true, streak: habit.streak + 1 }
            : habit
        ),
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    case 'AWARD_XP': {
      const newXp = (state.xp || 0) + action.payload;
      // Simple level every 100 XP
      const newLevel = Math.floor(newXp / 100) + 1;
      // Evolve pet by thresholds
      let nextPet: VirtualPet | null = state.pet || null;
      if (nextPet) {
        let nextStage: PetStage = nextPet.stage;
        if (newXp >= 500) nextStage = 'adult';
        else if (newXp >= 100) nextStage = 'teen';
        else nextStage = 'baby';
        nextPet = { ...nextPet, stage: nextStage };
      }
      return { ...state, xp: newXp, level: newLevel, pet: nextPet };
    }
    case 'SET_PET':
      return { ...state, pet: action.payload };
    case 'RENAME_PET':
      return state.pet ? { ...state, pet: { ...state.pet, name: action.payload } } : state;
    case 'TOGGLE_MOBILE_MENU':
      return { ...state, isMobileMenuOpen: !state.isMobileMenuOpen };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Load state from localStorage
    const savedState = localStorage.getItem('mentalHealthApp');
    if (savedState) {
      dispatch({ type: 'LOAD_STATE', payload: JSON.parse(savedState) });
    }
  }, []);

  useEffect(() => {
    // Save state to localStorage
    localStorage.setItem('mentalHealthApp', JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);