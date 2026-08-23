export type ActivityLevel = "sedentary" | "light" | "moderate" | "active";

export function calculateDailyCalories(age: number, gender: "female" | "male", weightKg: number, heightCm: number, activityLevel: ActivityLevel) {
  const basal = gender === "male" ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5 : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  const multiplier = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 }[activityLevel];
  return Math.round(basal * multiplier);
}
