export interface LessonItem {
  title: string
  duration: string
  preview: boolean
  active: boolean
}

export interface CourseModule {
  id: number
  title: string
  duration: string
  items: LessonItem[]
}

export interface CourseFeature {
  bold: string
  rest: string
}

export interface CourseCurriculumContent {
  badgeText: string
  headingLines: string[]
  featureCardTitle: string
  previewLabel: string
  ctaText: string
}
