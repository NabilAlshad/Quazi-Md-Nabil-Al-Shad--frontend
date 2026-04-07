import type { ProblemContent, ProblemImage } from "../types/problem.types"

export const PROBLEM_CONTENT: ProblemContent = {
  badgeText: "Are Distractions Holding You Back?",
}

export const PROBLEM_TEXT_LINES = [
  "If you struggle to focus, feel overwhelmed",
  "by endless tasks, or procrastinate instead",
  "of making progress, you're not alone.",
]

export const PROBLEM_IMAGES: ProblemImage[] = [
  {
    src: "/assets/images/img1.jpg",
    alt: "Stressed person",
    z: "z-10",
    shadow: "shadow-[0_0_30px_rgba(0,0,0,0.5)]",
  },
  {
    src: "/assets/images/img9.jpg",
    alt: "Overwhelmed person",
    z: "z-20",
    shadow: "shadow-[0_0_40px_rgba(0,0,0,0.8)]",
  },
  {
    src: "/assets/images/img3.jpg",
    alt: "Procrastinating person",
    z: "z-10",
    shadow: "shadow-[0_0_30px_rgba(0,0,0,0.5)]",
  },
]
