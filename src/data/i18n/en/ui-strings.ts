export const en = {
  // Course page
  freeCourse: "Free Course",
  selfPaced: "Self-Paced",
  modules: "modules",
  hours: "hours",
  lessons: "lessons",
  courseCurriculum: "Course Curriculum",
  allCourses: "All Courses",
  lookingFor: "Looking for",
  digitalDesignSkills: "digital design skills",
  buildingScienceFundamentals: "building science fundamentals",
  browse: "Browse",

  // Module overview
  moduleLabel: "Module",
  lessonsLabel: "Lessons",
  complete: "complete",
  backTo: "Back to",

  // Lesson page
  lessonLabel: "Lesson",
  of: "of",
  lessonsComplete: "lessons complete",
  completed: "Completed",
  markAsComplete: "Mark as Complete",
  previous: "Previous",
  next: "Next",
  videoComingSoon: "Video coming soon",
  videoNextUpdate: "Will be added in the next update",
  whatYoullLearn: "What You'll Learn",

  // Breadcrumb
  courses: "Courses",

  // Language dialog
  chooseLanguage: "Choose your language",
  chooseLanguageDesc: "Select your preferred language for this course. You can change this anytime.",
  english: "English",
  cebuano: "Cebuano (Bisaya)",

  // Language switcher
  language: "Language",

  // Difficulty labels
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  allLevels: "All Levels",

  // Not found
  courseNotFound: "Course not found",
  moduleNotFound: "Module not found",
  lessonNotFound: "Lesson not found",
  browseCourses: "Browse Courses",
  backToCourses: "Back to Courses",
} as const

export type UIStringKey = keyof typeof en
