export type BmiCategory = "Berat badan kurang" | "Rentang sehat" | "Berat badan berlebih" | "Obesitas";

export function calculateBmi(weightKg: number, heightCm: number) {
  const bmi = weightKg / ((heightCm / 100) ** 2);
  let category: BmiCategory;
  if (bmi < 18.5) category = "Berat badan kurang";
  else if (bmi < 25) category = "Rentang sehat";
  else if (bmi < 30) category = "Berat badan berlebih";
  else category = "Obesitas";
  return { value: Number(bmi.toFixed(1)), category };
}
