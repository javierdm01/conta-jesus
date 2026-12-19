import type { Job } from "./workspace-types";

// El resumen describe todos los partes del trabajo; no determina el importe facturado.
export function hoursSummary(job?: Pick<Job, "hours">): string {
  return [...(job?.hours ?? [])]
    .sort ( (a, b) => a.date.localeCompare(b.date) || (a.startTime ?? "").localeCompare(b.startTime ?? "") )
    .map((entry) => {
      const date = entry.date.slice(0, 10).split("-").reverse().join("/");
      const time = entry.startTime && entry.endTime ? `${entry.startTime} a ${entry.endTime}` : "horario no registrado";
      return `${date} · ${time} · ${Number(entry.hours).toString().replace(".", ",")} h`;
    }).join("\n");
}

export function laborLast<T extends { description: string; lotId?: string | null; costId?: string | null }>(lines: T[]): T[] {
  const labor = (l: T) => !l.lotId && !l.costId && /^mano de obra(?:\b|$)/i.test(l.description.trim());
  return [...lines.filter((l) => !labor(l)), ...lines.filter(labor)];
}
