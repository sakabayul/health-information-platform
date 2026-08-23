import { describe, expect, it } from "vitest";

import { calculateBmi } from "@/lib/health-tools/bmi";
import { calculateWaterIntake } from "@/lib/health-tools/water";
import { calculateDailyCalories } from "@/lib/health-tools/calories";
import { getSleepWindows } from "@/lib/health-tools/sleep";

describe("health tools", () => {
  it("calculates BMI and category", () => {
    expect(calculateBmi(70, 175)).toEqual({ value: 22.9, category: "Rentang sehat" });
  });

  it("calculates water intake with activity adjustment", () => {
    expect(calculateWaterIntake(70, "high")).toBe(2800);
  });

  it("calculates estimated daily calories", () => {
    expect(calculateDailyCalories(30, "female", 60, 165, "moderate")).toBe(2046);
  });

  it("returns suggested sleep windows", () => {
    expect(getSleepWindows("07:00")[0]?.time).toBe("23:30");
  });
});