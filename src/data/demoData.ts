import { KnowledgeCard, ForumPost, Achievement, Habit, Resource, ChatMessage, MoodEntry } from '../types';

export const demoMoods: MoodEntry[] = [
  { id: '1', date: '2024-01-15', mood: 4, note: 'Had a great day with friends' },
  { id: '2', date: '2024-01-14', mood: 3, note: 'Feeling okay, bit stressed about exams' },
  { id: '3', date: '2024-01-13', mood: 5, note: 'Completed my project successfully!' },
  { id: '4', date: '2024-01-12', mood: 2, note: 'Feeling low today' },
  { id: '5', date: '2024-01-11', mood: 3, note: 'Average day' },
  { id: '6', date: '2024-01-10', mood: 4, note: 'Good workout session' },
  { id: '7', date: '2024-01-09', mood: 3, note: 'Balanced day' },
];

export const demoChatMessages: ChatMessage[] = [
  { id: '1', type: 'bot', content: 'Hello! I\'m here to support you. How are you feeling today?', timestamp: '2024-01-15T10:00:00' },
  { id: '2', type: 'user', content: 'I\'ve been feeling a bit anxious about my upcoming exams.', timestamp: '2024-01-15T10:01:00' },
  { id: '3', type: 'bot', content: 'I understand exam anxiety can be overwhelming. Let\'s try some breathing exercises. Take a deep breath in for 4 counts, hold for 4, and exhale for 4. Would you like to try this together?', timestamp: '2024-01-15T10:02:00' },
];

export const knowledgeCards: KnowledgeCard[] = [
  {
    id: '1',
    title: 'Understanding Anxiety',
    content: 'Anxiety is a normal response to stress, but when it becomes overwhelming, it can impact daily life. Learn coping strategies and when to seek help.',
    language: 'en',
    category: 'Mental Health',
    tags: ['anxiety', 'coping', 'mental health']
  },
  {
    id: '2',
    title: 'चिंता को समझना',
    content: 'चिंता तनाव की एक सामान्य प्रतिक्रिया है, लेकिन जब यह अत्यधिक हो जाती है, तो यह दैनिक जीवन को प्रभावित कर सकती है।',
    language: 'hi',
    category: 'Mental Health',
    tags: ['चिंता', 'मानसिक स्वास्थ्य']
  },
  {
    id: '3',
    title: 'Study-Life Balance',
    content: 'Maintaining a healthy balance between academic pursuits and personal well-being is crucial for long-term success and happiness.',
    language: 'en',
    category: 'Academic',
    tags: ['study', 'balance', 'wellness']
  },
  {
    id: '4',
    title: 'Mindfulness Techniques',
    content: 'Simple mindfulness practices that can be incorporated into your daily routine to reduce stress and improve focus.',
    language: 'en',
    category: 'Wellness',
    tags: ['mindfulness', 'meditation', 'stress']
  }
];

export const forumPosts: ForumPost[] = [
  {
    id: '1',
    author: 'Student123',
    title: 'Dealing with exam stress - tips that worked for me',
    content: 'I wanted to share some strategies that helped me manage my anxiety during finals week. Breaking tasks into smaller chunks really made a difference...',
    category: 'Academic Stress',
    upvotes: 15,
    replies: [
      {
        id: '1-1',
        author: 'Anonymous',
        content: 'Thank you for sharing! The pomodoro technique suggestion is really helpful.',
        timestamp: '2024-01-15T14:30:00',
        upvotes: 3
      }
    ],
    timestamp: '2024-01-15T12:00:00',
    isAnonymous: false
  },
  {
    id: '2',
    author: 'Anonymous',
    title: 'Feeling overwhelmed with coursework',
    content: 'I\'ve been struggling to keep up with my assignments and feeling really stressed. Any advice on time management?',
    category: 'General Support',
    upvotes: 8,
    replies: [],
    timestamp: '2024-01-15T10:00:00',
    isAnonymous: true
  }
];

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Started your mental health journey',
    icon: '🌱',
    unlocked: true,
    unlockedAt: '2024-01-15T10:00:00'
  },
  {
    id: '2',
    title: 'Mood Tracker',
    description: 'Logged your mood for 7 consecutive days',
    icon: '📊',
    unlocked: false
  },
  {
    id: '3',
    title: 'Community Helper',
    description: 'Helped 5 people in the community forum',
    icon: '🤝',
    unlocked: false
  },
  {
    id: '4',
    title: 'Mindful Streaker',
    description: 'Completed 30 days of mindfulness',
    icon: '🧘',
    unlocked: false
  }
];

export const habits: Habit[] = [
  {
    id: '1',
    title: 'Morning Meditation',
    description: 'Start your day with 5 minutes of mindfulness',
    completed: false,
    streak: 3
  },
  {
    id: '2',
    title: 'Gratitude Journal',
    description: 'Write down 3 things you\'re grateful for',
    completed: true,
    streak: 5
  },
  {
    id: '3',
    title: 'Evening Reflection',
    description: 'Reflect on your day and emotions',
    completed: false,
    streak: 1
  },
  {
    id: '4',
    title: 'Deep Breathing',
    description: 'Practice breathing exercises for 3 minutes',
    completed: false,
    streak: 0
  }
];

export const resources: Resource[] = [
  {
    id: '1',
    title: 'Managing Test Anxiety',
    type: 'article',
    content: 'Learn effective strategies to cope with pre-exam stress and perform better under pressure.',
    duration: '5 min read',
    category: 'Academic',
    bookmarked: false
  },
  {
    id: '2',
    title: 'Guided Relaxation Meditation',
    type: 'video',
    content: 'A soothing guided meditation to help you relax and unwind after a stressful day.',
    duration: '10 mins',
    category: 'Wellness',
    bookmarked: true
  },
  {
    id: '3',
    title: '4-7-8 Breathing Exercise',
    type: 'exercise',
    content: 'A simple but powerful breathing technique to reduce anxiety and promote better sleep.',
    duration: '3 mins',
    category: 'Exercises',
    bookmarked: false
  }
];

export const emergencyContacts = [
  {
    name: 'AASRA',
    phone: '91-9820466726',
    hours: '24/7',
    description: 'Suicide prevention helpline'
  },
  {
    name: 'iCALL',
    phone: '022-25521111',
    hours: '10 AM - 8 PM',
    description: 'Psychosocial helpline'
  },
  {
    name: 'Vandrevala Foundation',
    phone: '1860-2662-345',
    hours: '24/7',
    description: 'Mental health support'
  }
];

export const counselors = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Anxiety & Depression',
    rating: 4.9,
    experience: '8 years',
    available: true,
    image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '2',
    name: 'Dr. Rajesh Kumar',
    specialization: 'Academic Stress',
    rating: 4.8,
    experience: '12 years',
    available: true,
    image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '3',
    name: 'Dr. Emily Chen',
    specialization: 'Relationship Issues',
    rating: 4.9,
    experience: '6 years',
    available: false,
    image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=200'
  }
];

// Sleep Support Demo Data
export const demoSleepLog = [
  { date: '2024-01-15', hoursSlept: 7.5, quality: 4, dreams: true },
  { date: '2024-01-14', hoursSlept: 6.0, quality: 3, dreams: false },
  { date: '2024-01-13', hoursSlept: 8.0, quality: 5, dreams: true },
  { date: '2024-01-12', hoursSlept: 5.5, quality: 2, dreams: false },
  { date: '2024-01-11', hoursSlept: 7.0, quality: 4, dreams: true }
];

export const demoDreamEntries = [
  {
    id: '1',
    date: '2024-01-15',
    title: 'Flying Over Mountains',
    content: 'I was flying over beautiful mountain ranges with complete freedom and joy.',
    stressLevel: 2,
    sleepQuality: 5
  },
  {
    id: '2',
    date: '2024-01-13',
    title: 'Exam Hall Nightmare',
    content: 'I was in an exam hall but couldn\'t remember anything I studied.',
    stressLevel: 8,
    sleepQuality: 3
  }
];

export const sleepSOSContent = {
  calmingText: "Take a deep breath. You are safe. Let your body sink into the bed. Release the tension in your shoulders. Allow your mind to settle into this moment of peace.",
  audioLinks: [
    { title: "Ocean Waves (10 min)", url: "#demo-ocean-waves" },
    { title: "Rain Sounds (15 min)", url: "#demo-rain-sounds" }
  ]
};

// Escape Tension Demo Data
export const demoJournalEntries = [
  {
    id: '1',
    date: '2024-01-14',
    content: 'Feeling overwhelmed with assignments but trying to break them into smaller tasks.'
  },
  {
    id: '2',
    date: '2024-01-12',
    content: 'Had an anxiety episode today. Used breathing techniques and felt better after 20 minutes.'
  }
];

export const intrusiveThoughtDemo = {
  thought: "I'm going to fail this exam and disappoint everyone",
  reframe: "This is just one exam, not a measure of my worth. I've prepared as best I can, and I have support regardless of the outcome. One test doesn't define my future."
};

export const groundingExercise = {
  title: "5-4-3-2-1 Grounding Technique",
  steps: [
    "5 things you can see: desk, lamp, book, pen, window",
    "4 things you can touch: soft blanket, smooth table, cool air, warm cup",
    "3 things you can hear: birds outside, air conditioning, distant traffic",
    "2 things you can smell: coffee, fresh air",
    "1 thing you can taste: mint from your gum"
  ]
};

export const sleepCompanionDemo = {
  nightLog: "Had trouble falling asleep due to racing thoughts about tomorrow's presentation. Used breathing exercises.",
  meditationAudio: { title: "Bedtime Body Scan (12 min)", url: "#demo-body-scan" }
};

export const loopBreakerMessages = [
  "Remember: This feeling is temporary, you are stronger than you know.",
  "Take three deep breaths. You've overcome challenges before.",
  "Your worth isn't determined by this moment. You are enough.",
  "Focus on one small positive step you can take right now.",
  "This too shall pass. You have people who care about you."
];

export const bodyReassuranceSymptoms = [
  {
    symptom: "Racing Heart",
    explanation: "Your heart rate increases during anxiety as part of the fight-or-flight response. This is normal and temporary."
  },
  {
    symptom: "Tight Chest",
    explanation: "Muscle tension in the chest area is common during stress. Try gentle stretching or breathing exercises."
  }
];

export const distractionGames = [
  { title: "Memory Match", description: "Test your memory with card matching", url: "#demo-memory-game" },
  { title: "Tic Tac Toe", description: "Classic game to engage your mind", url: "#demo-tic-tac-toe" }
];

// Soul Space Demo Data
export const meditationSessions = [
  { title: "3-Minute Breathing Space", duration: "3 min", url: "#demo-3min-breath" },
  { title: "5-Minute Calm Focus", duration: "5 min", url: "#demo-5min-calm" }
];

export const healingMusicOptions = [
  { title: "Rain Sounds", url: "#demo-rain-music" },
  { title: "Piano Ambience", url: "#demo-piano-music" },
  { title: "White Noise", url: "#demo-white-noise" }
];

export const dreamAnalysisDemo = [
  {
    id: '1',
    dream: "Flying Over Mountains",
    symbols: ["Freedom", "Achievement", "Higher Perspective"],
    suggestion: "Consider meditation practices that help you feel more grounded while maintaining your sense of freedom."
  },
  {
    id: '2',
    dream: "Lost in Forest",
    symbols: ["Confusion", "Search for Direction", "Hidden Knowledge"],
    suggestion: "Try journaling exercises to explore what direction you're seeking in your current life situation."
  }
];

export const creativeExpressionDemo = {
  placeholderText: "Use this space to draw with words, express your feelings, or plan creative projects...",
  playlist: { title: "Creative Flow Playlist", url: "#demo-creative-playlist" }
};

export const futureLetterExample = {
  title: "Letter scheduled for March 15, 2024",
  preview: "Dear Future Me, I hope you remember how hard you worked during this challenging time..."
};

export const kindnessWallNotes = [
  "Your smile brightened someone's day today, even if you didn't notice.",
  "The world is better with you in it. Keep going, you're doing great!",
  "Remember that asking for help is a sign of strength, not weakness."
];

export const aiSafeSpaceDemo = {
  placeholderImage: "/api/placeholder/400/300",
  description: "A peaceful garden with a gentle stream flowing through, surrounded by tall trees and soft sunlight filtering through the leaves."
};

export const roleplayModeDemo = [
  { role: "supportive-friend", message: "Hey, I can see you're going through a tough time. Want to talk about it?" },
  { role: "coach", message: "What's one small step you could take today to move toward your goal?" }
];

// Student Space Demo Data
export const collegeScriptsDemo = [
  "I appreciate the feedback. Could I get guidance on improving my essay structure?",
  "I'm feeling anxious about the upcoming exam. Are there practice materials you'd recommend?"
];

export const peerSupportDemo = [
  {
    question: "How do you manage study schedules with part-time work?",
    answers: [
      "I use time-blocking and prioritize based on deadlines",
      "Setting small daily goals helps me stay consistent"
    ]
  },
  {
    question: "Any tips for dealing with imposter syndrome?",
    answers: [
      "Remember that everyone feels this way sometimes",
      "Keep a list of your accomplishments to review when doubting yourself"
    ]
  },
  {
    question: "Best study techniques for memorizing complex concepts?",
    answers: [
      "Try the Feynman technique - explain it in simple terms",
      "Spaced repetition and active recall work great for me"
    ]
  }
];

export const habitBuilderTasks = [
  { id: '1', task: 'Drink water', completed: false },
  { id: '2', task: 'Read 5 minutes', completed: true },
  { id: '3', task: 'Stretch', completed: false }
];

export const resourceLibraryDemo = [
  {
    title: "Effective Study Techniques for Better Retention",
    type: "article",
    duration: "7 min read"
  },
  {
    title: "Managing Pre-Exam Anxiety",
    type: "guide",
    duration: "5 min read"
  }
];

export const communityForumsDemo = [
  {
    id: '1',
    title: "Study groups for finals - anyone interested?",
    category: "Study Help",
    replies: 12,
    lastActivity: "2 hours ago"
  },
  {
    id: '2',
    title: "Dealing with procrastination - what works for you?",
    category: "Productivity",
    replies: 8,
    lastActivity: "5 hours ago"
  }
];