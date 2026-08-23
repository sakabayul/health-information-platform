export function getSleepWindows(wakeUpTime: string) {
  const [hours, minutes] = wakeUpTime.split(":").map(Number);
  const wakeUp = new Date(2000, 0, 1, hours, minutes);
  return [
    { label: "7,5 jam tidur", time: subtractHours(wakeUp, 7.5) },
    { label: "9 jam tidur", time: subtractHours(wakeUp, 9) },
  ];
}

function subtractHours(date: Date, hours: number) {
  const result = new Date(date.getTime() - hours * 60 * 60 * 1000);
  return `${String(result.getHours()).padStart(2, "0")}:${String(result.getMinutes()).padStart(2, "0")}`;
}
