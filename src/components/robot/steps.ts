/** Engineering stages, in the order the machine is built. */
export const STEPS = [
  { id: "design", label: "Design", mark: -30, seconds: 6 },
  { id: "mechanics", label: "Mechanics", mark: -15, seconds: 7 },
  { id: "electronics", label: "Electronics", mark: 0, seconds: 7 },
  { id: "software", label: "Software", mark: 15, seconds: 9 },
  { id: "automation", label: "Automation", mark: 30, seconds: 14 },
] as const;

export type StepId = (typeof STEPS)[number]["id"];
/** "intro" is the finished arm, shown while the needle makes its first swing. */
export type SceneState = StepId | "intro";
