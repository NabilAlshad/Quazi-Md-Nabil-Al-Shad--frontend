
export type BlueprintIconName = "Lightbulb" | "Brain" | "BadgeCheck" | "Waypoints"

export interface BlueprintStep {
  icon: BlueprintIconName
  text: string
}

export interface BlueprintContent {
  badgeText: string
  headingLines: string[]
}
