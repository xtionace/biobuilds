import type { UIStringKey } from "../en/ui-strings"

export const ceb: Record<UIStringKey, string> = {
  // Course page
  freeCourse: "Libre nga Kurso",
  selfPaced: "Kaugalingon nga Paso",
  modules: "mga module",
  hours: "ka oras",
  lessons: "mga leksyon",
  courseCurriculum: "Curriculum sa Kurso",
  allCourses: "Tanang Kurso",
  lookingFor: "Nangita ka ba og",
  digitalDesignSkills: "kahanas sa digital design",
  buildingScienceFundamentals: "mga pundasyon sa building science",
  browse: "Tan-awa",

  // Module overview
  moduleLabel: "Module",
  lessonsLabel: "Mga Leksyon",
  complete: "nahuman",
  backTo: "Balik sa",

  // Lesson page
  lessonLabel: "Leksyon",
  of: "sa",
  lessonsComplete: "mga leksyon nahuman",
  completed: "Nahuman",
  markAsComplete: "Markahi nga Nahuman",
  previous: "Nauna",
  next: "Sunod",
  videoComingSoon: "Moabot pa ang video",
  videoNextUpdate: "Idugang sa sunod nga update",
  whatYoullLearn: "Unsay Imong Makat-onan",

  // Breadcrumb
  courses: "Mga Kurso",

  // Language dialog
  chooseLanguage: "Pilia ang imong pinulongan",
  chooseLanguageDesc: "Pilia ang imong gusto nga pinulongan alang niini nga kurso. Mahimo nimong usbon kini bisan kanus-a.",
  english: "English",
  cebuano: "Cebuano (Bisaya)",

  // Language switcher
  language: "Pinulongan",

  // Difficulty labels
  beginner: "Nagsugod",
  intermediate: "Tungatunga",
  advanced: "Abante",
  allLevels: "Tanang Lebel",

  // Not found
  courseNotFound: "Wala makita ang kurso",
  moduleNotFound: "Wala makita ang module",
  lessonNotFound: "Wala makita ang leksyon",
  browseCourses: "Tan-awa ang mga Kurso",
  backToCourses: "Balik sa mga Kurso",
} as const
