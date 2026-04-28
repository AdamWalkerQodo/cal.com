import { MAX_EVENT_DURATION_MINUTES, MIN_EVENT_DURATION_MINUTES } from "./constants";

export type DurationUnit = "minutes" | "hours";

export function minutesToHours(minutes: number): number {
  return minutes / 60;
}

export function hoursToMinutes(hours: number): number {
  return hours * 60;
}

export function convertDuration(value: number, from: DurationUnit, to: DurationUnit): number {
  if (from === to) return value;
  return from === "minutes" ? minutesToHours(value) : hoursToMinutes(value);
}

export function isValidDuration(durationMinutes: number): boolean {
  return (
    Number.isFinite(durationMinutes) &&
    durationMinutes >= MIN_EVENT_DURATION_MINUTES &&
    durationMinutes <= MAX_EVENT_DURATION_MINUTES
  );
}

export function formatDuration(durationMinutes: number): string {
  if (durationMinutes < 60) return `${durationMinutes}m`;
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}
