export function calculateWaterIntake(weightKg: number, activityLevel: "low" | "moderate" | "high") {
  const activityBonus = { low: 0, moderate: 350, high: 700 }[activityLevel];
  return Math.round(weightKg * 30 + activityBonus);
}
