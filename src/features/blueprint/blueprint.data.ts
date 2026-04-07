/** Icon name must match a Lucide icon exported from 'lucide-react'. */
export type BlueprintIconName = "Lightbulb" | "Brain" | "BadgeCheck" | "Waypoints"

export interface BlueprintStep {
  icon: BlueprintIconName
  text: string
}

export const BLUEPRINT_STEPS: BlueprintStep[] = [
  {
    icon: "Lightbulb",
    text: "Develop laser-sharp focus &\neliminate distractions.",
  },
  {
    icon: "Brain",
    text: "Master deep work techniques\nfor smarter productivity.",
  },
  {
    icon: "BadgeCheck",
    text: "Overcome procrastination &\nget more done.",
  },
  {
    icon: "Waypoints",
    text: "Build lasting habits for long-\nterm success.",
  },
]
