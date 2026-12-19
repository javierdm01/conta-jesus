type Linked = { lotId?: string | null; costId?: string | null; serviceId?: string | null; quantity: string };
const linkedKey = (line: Linked) => line.lotId ? `lot:${line.lotId}` : line.costId ? `cost:${line.costId}` : line.serviceId ? `service:${line.serviceId}` : "";

// Las lineas manuales y los precios ya revisados se conservan; las cantidades vinculadas se recalculan.
export function rebuildInvoiceLines<T extends Linked, I extends Linked>(current: T[], items: I[], create: (item: I) => T): T[] {
  const existing = new Map(current.filter((line) => linkedKey(line)).map((line) => [linkedKey(line), line]));
  const pending = new Map(items.map((item) => [linkedKey(item), item]));
  const result: T[] = [];
  for (const line of current) {
    const key = linkedKey(line);
    if (!key) { result.push(line); continue; }
    const item = pending.get(key);
    if (item) { result.push({ ...line, quantity: item.quantity }); pending.delete(key); }
  }
  for (const [key, item] of pending) {
    const old = existing.get(key);
    result.push(old ? { ...old, quantity: item.quantity } : create(item));
  }
  return result;
}

type Labor = Linked & { description: string; unit: string };
export function rebuildLaborLine<T extends Labor>(lines: T[], recalculated: T | null): T[] {
  const isHours = (line: T) => !linkedKey(line) && /^mano de obra$/i.test(line.description.trim()) && /^(h|hora|horas)$/i.test(line.unit.trim());
  const existing = lines.find(isHours);
  const result = lines.filter((line) => !isHours(line));
  if (recalculated) result.push(existing ? { ...existing, quantity: recalculated.quantity } : recalculated);
  return result;
}
