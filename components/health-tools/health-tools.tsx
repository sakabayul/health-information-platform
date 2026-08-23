"use client";

import { useState, type ReactNode } from "react";
import { z } from "zod";

import { calculateBmi } from "@/lib/health-tools/bmi";
import { calculateWaterIntake } from "@/lib/health-tools/water";
import { calculateDailyCalories } from "@/lib/health-tools/calories";
import { getSleepWindows } from "@/lib/health-tools/sleep";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function Field({
  id,
  label,
  type = "number",
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

function Result({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-md bg-secondary p-4 text-secondary-foreground">
      {children}
    </div>
  );
}

export function HealthTools() {
  const [bmi, setBmi] = useState({ weight: "", height: "" });
  const [bmiResult, setBmiResult] = useState<{
    value: number;
    category: string;
  } | null>(null);
  const [water, setWater] = useState({ weight: "", activity: "moderate" });
  const [waterResult, setWaterResult] = useState<number | null>(null);
  const [calories, setCalories] = useState({
    age: "",
    gender: "female",
    weight: "",
    height: "",
    activity: "moderate",
  });
  const [calorieResult, setCalorieResult] = useState<number | null>(null);
  const [wakeUp, setWakeUp] = useState("07:00");
  const [sleepResult, setSleepResult] = useState<ReturnType<
    typeof getSleepWindows
  > | null>(null);
  const [error, setError] = useState("");

  function run<T>(
    schema: z.ZodType<T>,
    values: unknown,
    callback: (data: T) => void,
  ) {
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Periksa input kamu.");
      return;
    }
    setError("");
    callback(parsed.data);
  }

  return (
    <Tabs defaultValue="bmi" className="w-full">
      <TabsList className="grid h-auto w-full grid-cols-2 md:grid-cols-4">
        <TabsTrigger value="bmi">BMI</TabsTrigger>
        <TabsTrigger value="water">Air</TabsTrigger>
        <TabsTrigger value="calories">Kalori</TabsTrigger>
        <TabsTrigger value="sleep">Tidur</TabsTrigger>
      </TabsList>
      <TabsContent value="bmi">
        <Card>
          <CardHeader>
            <CardTitle>BMI Calculator</CardTitle>
            <CardDescription>
              Gunakan berat dalam kilogram dan tinggi dalam sentimeter.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-4">
              <Field
                id="bmi-weight"
                label="Berat (kg)"
                value={bmi.weight}
                onChange={(value) => setBmi({ ...bmi, weight: value })}
              />
              <Field
                id="bmi-height"
                label="Tinggi (cm)"
                value={bmi.height}
                onChange={(value) => setBmi({ ...bmi, height: value })}
              />
              <Button
                onClick={() =>
                  run(
                    z.object({
                      weight: z.coerce.number().positive(),
                      height: z.coerce.number().positive(),
                    }),
                    bmi,
                    (data) =>
                      setBmiResult(calculateBmi(data.weight, data.height)),
                  )
                }
              >
                Hitung BMI
              </Button>
            </div>
            {bmiResult && (
              <Result>
                <p className="text-2xl font-semibold">{bmiResult.value}</p>
                <p>{bmiResult.category}</p>
              </Result>
            )}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="water">
        <Card>
          <CardHeader>
            <CardTitle>Water Intake</CardTitle>
            <CardDescription>
              Perkiraan kebutuhan air harian berdasarkan berat dan aktivitas.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-4">
              <Field
                id="water-weight"
                label="Berat (kg)"
                value={water.weight}
                onChange={(value) => setWater({ ...water, weight: value })}
              />
              <div className="grid gap-2">
                <Label>Level aktivitas</Label>
                <Select
                  value={water.activity}
                  onValueChange={(value) =>
                    setWater({ ...water, activity: value })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Rendah</SelectItem>
                    <SelectItem value="moderate">Sedang</SelectItem>
                    <SelectItem value="high">Tinggi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={() =>
                  run(
                    z.object({
                      weight: z.coerce.number().positive(),
                      activity: z.enum(["low", "moderate", "high"]),
                    }),
                    water,
                    (data) =>
                      setWaterResult(
                        calculateWaterIntake(data.weight, data.activity),
                      ),
                  )
                }
              >
                Hitung kebutuhan air
              </Button>
            </div>
            {waterResult && (
              <Result>
                <p className="text-2xl font-semibold">{waterResult} ml</p>
                <p>Perkiraan kebutuhan air harian.</p>
              </Result>
            )}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="calories">
        <Card>
          <CardHeader>
            <CardTitle>Calorie Calculator</CardTitle>
            <CardDescription>
              Hasil ini estimasi, bukan rekomendasi medis personal.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-4">
              <Field
                id="calorie-age"
                label="Usia"
                value={calories.age}
                onChange={(value) => setCalories({ ...calories, age: value })}
              />
              <Field
                id="calorie-weight"
                label="Berat (kg)"
                value={calories.weight}
                onChange={(value) =>
                  setCalories({ ...calories, weight: value })
                }
              />
              <Field
                id="calorie-height"
                label="Tinggi (cm)"
                value={calories.height}
                onChange={(value) =>
                  setCalories({ ...calories, height: value })
                }
              />
              <div className="grid gap-2">
                <Label>Gender</Label>
                <Select
                  value={calories.gender}
                  onValueChange={(value) =>
                    setCalories({ ...calories, gender: value })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="female">Perempuan</SelectItem>
                    <SelectItem value="male">Laki-laki</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Level aktivitas</Label>
                <Select
                  value={calories.activity}
                  onValueChange={(value) =>
                    setCalories({ ...calories, activity: value })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedikit bergerak</SelectItem>
                    <SelectItem value="light">Ringan</SelectItem>
                    <SelectItem value="moderate">Sedang</SelectItem>
                    <SelectItem value="active">Aktif</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={() =>
                  run(
                    z.object({
                      age: z.coerce.number().positive(),
                      gender: z.enum(["female", "male"]),
                      weight: z.coerce.number().positive(),
                      height: z.coerce.number().positive(),
                      activity: z.enum([
                        "sedentary",
                        "light",
                        "moderate",
                        "active",
                      ]),
                    }),
                    calories,
                    (data) =>
                      setCalorieResult(
                        calculateDailyCalories(
                          data.age,
                          data.gender,
                          data.weight,
                          data.height,
                          data.activity,
                        ),
                      ),
                  )
                }
              >
                Hitung kalori
              </Button>
            </div>
            {calorieResult && (
              <Result>
                <p className="text-2xl font-semibold">{calorieResult} kkal</p>
                <p>
                  Estimasi kebutuhan harian, bukan rekomendasi medis personal.
                </p>
              </Result>
            )}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="sleep">
        <Card>
          <CardHeader>
            <CardTitle>Sleep Calculator</CardTitle>
            <CardDescription>
              Pilih waktu bangun untuk melihat beberapa waktu tidur yang
              disarankan.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-4">
              <Field
                id="wake-up"
                label="Waktu bangun"
                type="time"
                value={wakeUp}
                onChange={setWakeUp}
              />
              <Button
                onClick={() =>
                  run(
                    z.object({ wakeUp: z.string().regex(/^\d{2}:\d{2}$/) }),
                    { wakeUp },
                    (data) => setSleepResult(getSleepWindows(data.wakeUp)),
                  )
                }
              >
                Cari waktu tidur
              </Button>
            </div>
            {sleepResult && (
              <Result>
                <div className="space-y-2">
                  {sleepResult.map((window) => (
                    <p key={window.label}>
                      <strong>{window.time}</strong> · {window.label}
                    </p>
                  ))}
                </div>
              </Result>
            )}
          </CardContent>
        </Card>
      </TabsContent>
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </Tabs>
  );
}
