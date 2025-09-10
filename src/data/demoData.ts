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
    fullContent: `# Understanding Anxiety

Anxiety is a natural human emotion that everyone experiences from time to time. It's our body's way of responding to stress and potential threats. However, when anxiety becomes persistent, excessive, or interferes with daily activities, it may be a sign of an anxiety disorder.

## What is Anxiety?

Anxiety is characterized by feelings of worry, fear, or unease about future events or situations. While it's normal to feel anxious before a big exam, job interview, or important presentation, some people experience anxiety in situations that don't warrant such a response.

## Common Symptoms

**Physical symptoms:**
- Rapid heartbeat
- Sweating
- Trembling or shaking
- Shortness of breath
- Muscle tension
- Fatigue

**Emotional symptoms:**
- Persistent worry
- Feeling overwhelmed
- Irritability
- Restlessness
- Difficulty concentrating

## Coping Strategies

### 1. Deep Breathing Exercises
Practice the 4-7-8 technique: breathe in for 4 counts, hold for 7, exhale for 8.

### 2. Progressive Muscle Relaxation
Systematically tense and relax different muscle groups in your body.

### 3. Mindfulness and Meditation
Focus on the present moment without judgment.

### 4. Regular Exercise
Physical activity can significantly reduce anxiety symptoms.

### 5. Healthy Sleep Habits
Aim for 7-9 hours of quality sleep each night.

## When to Seek Professional Help

Consider reaching out to a mental health professional if:
- Anxiety interferes with daily activities
- You avoid situations due to anxiety
- You experience panic attacks
- You have thoughts of self-harm

Remember, seeking help is a sign of strength, not weakness. With proper support and treatment, anxiety can be effectively managed.`,
    language: 'en',
    category: 'Mental Health',
    tags: ['anxiety', 'coping', 'mental health']
  },
  {
    id: '2',
    title: 'चिंता को समझना',
    content: 'चिंता तनाव की एक सामान्य प्रतिक्रिया है, लेकिन जब यह अत्यधिक हो जाती है, तो यह दैनिक जीवन को प्रभावित कर सकती है।',
    fullContent: `# चिंता को समझना

चिंता एक प्राकृतिक मानवीय भावना है जिसका अनुभव हर व्यक्ति कभी न कभी करता है। यह तनाव और संभावित खतरों के प्रति हमारे शरीर की प्रतिक्रिया का तरीका है।

## चिंता क्या है?

चिंता भविष्य की घटनाओं या स्थितियों के बारे में चिंता, डर या बेचैनी की भावनाओं से चिह्नित होती है। जबकि किसी बड़ी परीक्षा, नौकरी के इंटरव्यू या महत्वपूर्ण प्रस्तुति से पहले चिंतित महसूस करना सामान्य है।

## सामान्य लक्षण

**शारीरिक लक्षण:**
- तेज़ दिल की धड़कन
- पसीना आना
- कांपना या हिलना
- सांस की तकलीफ
- मांसपेशियों में तनाव
- थकान

**भावनात्मक लक्षण:**
- निरंतर चिंता
- अभिभूत महसूस करना
- चिड़चिड़ाहट
- बेचैनी
- ध्यान केंद्रित करने में कठिनाई

## मुकाबला करने की रणनीतियां

### 1. गहरी सांस लेने के व्यायाम
4-7-8 तकनीक का अभ्यास करें: 4 गिनती के लिए सांस लें, 7 के लिए रोकें, 8 के लिए छोड़ें।

### 2. नियमित व्यायाम
शारीरिक गतिविधि चिंता के लक्षणों को काफी कम कर सकती है।

### 3. माइंडफुलनेस और ध्यान
बिना निर्णय के वर्तमान क्षण पर ध्यान दें।

## कब पेशेवर मदद लें

मानसिक स्वास्थ्य पेशेवर से संपर्क करने पर विचार करें यदि:
- चिंता दैनिक गतिविधियों में हस्तक्षेप करती है
- आप चिंता के कारण स्थितियों से बचते हैं
- आपको पैनिक अटैक आते हैं

याद रखें, मदद मांगना कमजोरी का नहीं बल्कि ताकत का संकेत है।`,
    language: 'hi',
    category: 'Mental Health',
    tags: ['चिंता', 'मानसिक स्वास्थ्य']
  },
  {
    id: '3',
    title: 'Study-Life Balance',
    content: 'Maintaining a healthy balance between academic pursuits and personal well-being is crucial for long-term success and happiness.',
    fullContent: `# Study-Life Balance: A Guide for Students

Achieving a healthy balance between academic responsibilities and personal well-being is one of the most important skills you can develop as a student. This balance is crucial not just for academic success, but for your overall health and happiness.

## Why Balance Matters

When we focus exclusively on studies without considering other aspects of life, we often experience:
- Burnout and exhaustion
- Decreased motivation
- Poor physical health
- Strained relationships
- Reduced creativity and problem-solving abilities

## Key Principles of Study-Life Balance

### 1. Time Management
- **Use a planner or digital calendar** to organize your schedule
- **Set realistic goals** for what you can accomplish each day
- **Prioritize tasks** based on importance and deadlines
- **Avoid procrastination** by breaking large tasks into smaller, manageable chunks

### 2. Create Boundaries
- **Designate study spaces** separate from relaxation areas
- **Set specific study hours** and stick to them
- **Learn to say no** to activities that don't align with your priorities
- **Turn off notifications** during focused study time

### 3. Self-Care Practices
- **Get adequate sleep** (7-9 hours per night)
- **Eat nutritious meals** regularly
- **Exercise regularly** - even 20-30 minutes daily can make a difference
- **Stay hydrated** throughout the day

### 4. Social Connections
- **Maintain friendships** outside of academic circles
- **Spend quality time** with family
- **Join clubs or activities** that interest you
- **Seek support** when you need it

## Practical Strategies

### The Pomodoro Technique
- Study for 25 minutes
- Take a 5-minute break
- Repeat 3-4 times
- Take a longer 15-30 minute break

### Weekly Planning
- Plan your week every Sunday
- Include both study time and leisure activities
- Build in buffer time for unexpected tasks
- Review and adjust as needed

### Stress Management
- Practice deep breathing exercises
- Try meditation or mindfulness
- Engage in hobbies you enjoy
- Spend time in nature

## Warning Signs of Imbalance

Watch out for these signs that your balance may be off:
- Constant fatigue or exhaustion
- Difficulty concentrating
- Neglecting personal hygiene or health
- Isolating from friends and family
- Feeling overwhelmed or anxious most of the time
- Loss of interest in activities you once enjoyed

## Creating Your Personal Balance

Remember that balance looks different for everyone. What works for your friend might not work for you. Experiment with different strategies and find what helps you feel most productive and fulfilled.

The goal isn't perfection—it's progress. Start small, be patient with yourself, and gradually build habits that support both your academic goals and your overall well-being.`,
    language: 'en',
    category: 'Academic',
    tags: ['study', 'balance', 'wellness']
  },
  {
    id: '4',
    title: 'Mindfulness Techniques',
    content: 'Simple mindfulness practices that can be incorporated into your daily routine to reduce stress and improve focus.',
    fullContent: `# Mindfulness Techniques for Daily Practice

Mindfulness is the practice of being fully present and engaged in the current moment, without judgment. It's a powerful tool for reducing stress, improving focus, and enhancing overall well-being.

## What is Mindfulness?

Mindfulness involves paying attention to your thoughts, feelings, bodily sensations, and surrounding environment with openness and without judgment. It's about being aware of where you are and what you're doing, without being overwhelmed by what's happening around you.

## Benefits of Mindfulness

Regular mindfulness practice can lead to:
- **Reduced stress and anxiety**
- **Improved focus and concentration**
- **Better emotional regulation**
- **Enhanced self-awareness**
- **Improved sleep quality**
- **Greater resilience to challenges**
- **Increased compassion and empathy**

## Simple Mindfulness Techniques

### 1. Mindful Breathing
**How to practice:**
- Find a comfortable position
- Close your eyes or soften your gaze
- Focus on your natural breath
- Notice the sensation of breathing in and out
- When your mind wanders, gently return focus to your breath

**Duration:** Start with 5 minutes, gradually increase to 10-20 minutes

### 2. Body Scan Meditation
**How to practice:**
- Lie down comfortably
- Start at the top of your head
- Slowly move your attention through each part of your body
- Notice any sensations without trying to change them
- Continue down to your toes

**Duration:** 10-30 minutes

### 3. Mindful Walking
**How to practice:**
- Walk at a slower pace than usual
- Focus on the sensation of your feet touching the ground
- Notice the movement of your legs and the rhythm of your steps
- Observe your surroundings without judgment

**Duration:** 5-15 minutes

### 4. Mindful Eating
**How to practice:**
- Eat without distractions (no TV, phone, or reading)
- Notice the colors, textures, and smells of your food
- Chew slowly and savor each bite
- Pay attention to how the food tastes and feels

### 5. The 5-4-3-2-1 Grounding Technique
**How to practice:**
- **5 things you can see** - Look around and name 5 things you can see
- **4 things you can touch** - Notice 4 things you can feel
- **3 things you can hear** - Listen for 3 different sounds
- **2 things you can smell** - Identify 2 scents
- **1 thing you can taste** - Notice any taste in your mouth

## Incorporating Mindfulness into Daily Life

### Morning Practice
- Start your day with 5 minutes of mindful breathing
- Set an intention for the day
- Practice gratitude by noting three things you're thankful for

### During Work/Study
- Take mindful breaks every hour
- Practice mindful breathing before stressful tasks
- Use transition moments (walking between classes) for brief mindfulness

### Evening Practice
- Reflect on your day without judgment
- Practice progressive muscle relaxation
- End with gratitude or loving-kindness meditation

## Tips for Building a Practice

### Start Small
- Begin with just 5 minutes a day
- Consistency is more important than duration
- Use apps or guided meditations if helpful

### Be Patient
- Your mind will wander - this is normal
- Don't judge yourself for having thoughts
- Gently return focus when you notice wandering

### Find What Works
- Experiment with different techniques
- Practice at different times of day
- Adapt techniques to fit your lifestyle

## Common Challenges and Solutions

**"I don't have time"**
- Start with just 3-5 minutes
- Practice during routine activities
- Use micro-moments throughout the day

**"My mind is too busy"**
- This is exactly why you need mindfulness
- Start with guided meditations
- Remember: noticing thoughts is mindfulness

**"I'm not doing it right"**
- There's no "perfect" way to be mindful
- The practice is in noticing and returning
- Be compassionate with yourself

Remember, mindfulness is a practice, not a destination. The more you practice, the more natural it becomes, and the more benefits you'll experience in your daily life.`,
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