// Mock data for development
export const mockUser = {
  userId: "1",
  email: "parent@example.com",
  subscriptionTier: "Family",
  children: [
    {
      childId: "1",
      name: "Emma",
      dob: "2012-05-15",
      learningStyle: "Visual",
      points: 2450,
      currentLevel: 8,
      badgesEarned: ["Math Master", "Science Explorer", "Reading Champion"]
    },
    {
      childId: "2", 
      name: "Alex",
      dob: "2014-09-22",
      learningStyle: "Kinesthetic",
      points: 1890,
      currentLevel: 6,
      badgesEarned: ["Math Beginner", "Story Writer"]
    }
  ]
};

export const mockLessonPods = [
  {
    podId: "1",
    subject: "Mathematics",
    gradeLevel: "4th",
    title: "Fractions Fundamentals",
    difficultyLevel: "Intermediate",
    estimatedTime: "15 min",
    isCompleted: true,
    score: 95
  },
  {
    podId: "2",
    subject: "Science",
    gradeLevel: "4th", 
    title: "Plant Life Cycles",
    difficultyLevel: "Beginner",
    estimatedTime: "12 min",
    isCompleted: true,
    score: 88
  },
  {
    podId: "3",
    subject: "English",
    gradeLevel: "4th",
    title: "Creative Writing Basics",
    difficultyLevel: "Intermediate",
    estimatedTime: "20 min",
    isCompleted: false,
    score: null
  },
  {
    podId: "4",
    subject: "History",
    gradeLevel: "4th",
    title: "Ancient Civilizations",
    difficultyLevel: "Advanced",
    estimatedTime: "18 min",
    isCompleted: false,
    score: null
  }
];

export const mockProgressData = [
  { subject: "Math", completed: 85, total: 100 },
  { subject: "Science", completed: 70, total: 100 },
  { subject: "English", completed: 60, total: 100 },
  { subject: "History", completed: 45, total: 100 }
];

export const mockWeeklyProgress = [
  { day: "Mon", score: 75 },
  { day: "Tue", score: 82 },
  { day: "Wed", score: 90 },
  { day: "Thu", score: 78 },
  { day: "Fri", score: 95 },
  { day: "Sat", score: 88 },
  { day: "Sun", score: 92 }
];