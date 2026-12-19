import { dec } from "./money";
import type { Job } from "./workspace-types";

// Snapshot editable: indica el total del trabajo, no implica que todas las horas se cobren en esta factura.
export function hoursSummary(job?: Pick<Job, "hours">): string {
  const hours = job?.hours ?? [];
  if (!hours.length) return "";
  const groups = new Map<string, ReturnType<typeof dec>>();
  for (const entry of hours) {
    const key = entry.activity;
    groups.set(key, (groups.get(key) ?? dec(0)).plus(entry.hours));
  }
  const total = hours.reduce((sum, entry) => sum.plus(entry.hours), dec(0));
  const format = (n: ReturnType<typeof dec>) => n.toString().replace(".", ",");
  return `Resumen de horas registradas del trabajo: ${format(total)} h\n${[...groups].sort(([a], [b]) => a.localeCompare(b, "es")).map(([activity, value]) => `${activity}: ${format(value)} h`).join("\n")}`;
}
