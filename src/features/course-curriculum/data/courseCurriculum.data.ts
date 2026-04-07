import type {
  CourseCurriculumContent,
  CourseFeature,
  CourseModule,
} from "../types/courseCurriculum.types"

export const COURSE_CURRICULUM_CONTENT: CourseCurriculumContent = {
  badgeText: "Course Curriculum",
  headingLines: [
    "Mastering Deep Work: A Structured",
    "Path to Peak Productivity",
  ],
  featureCardTitle: "Not only video lessons!",
  previewLabel: "Preview",
  ctaText: "Enroll now",
}

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 1,
    title: "Module 1: Foundations of Deep Work",
    duration: "1.7h of video",
    items: [
      { title: "Understanding Focus & Distraction", duration: "14:23", preview: true, active: true },
      { title: "The Science Behind Deep Work", duration: "22:51", preview: false, active: false },
      { title: "Identifying Your Productivity Killers", duration: "34:42", preview: false, active: false },
      { title: "How to Strengthen Your Attention Span", duration: "27:08", preview: false, active: false },
    ],
  },
  {
    id: 2,
    title: "Module 2: Building Your Deep Work Routine",
    duration: "1.3h of video",
    items: [],
  },
  {
    id: 3,
    title: "Module 3: Eliminating Procrastination",
    duration: "1.5h of video",
    items: [],
  },
  {
    id: 4,
    title: "Module 4: Advanced Focus & Productivity Hacks",
    duration: "1.2h of video",
    items: [],
  },
]

export const COURSE_FEATURES: CourseFeature[] = [
  { bold: "6h of videos", rest: " – Step-by-step deep work strategies." },
  { bold: "Templates & Trackers", rest: " – Stay on track effortlessly." },
  { bold: "Live Q&As", rest: " – Expert guidance & accountability." },
  { bold: "Exclusive Community", rest: " – Connect with others." },
]
