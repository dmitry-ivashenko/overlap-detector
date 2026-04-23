export interface ListEntry {
  id: string;
  label: string;
  value: string;
}

export function genLabel(n: number): string {
  return String.fromCharCode(65 + n);
}

export function addListEntry(
  lists: ListEntry[],
  nextId: number
): { lists: ListEntry[]; nextId: number } {
  const label = genLabel(lists.length);
  return {
    lists: [...lists, { id: String(nextId), label, value: "" }],
    nextId: nextId + 1,
  };
}

export function removeListEntry(
  lists: ListEntry[],
  id: string
): ListEntry[] {
  return lists
    .filter((l) => l.id !== id)
    .map((l, i) => ({ ...l, label: genLabel(i) }));
}

export function swapListValues(
  lists: ListEntry[],
  i: number,
  j: number
): ListEntry[] {
  const next = [...lists];
  const tmp = next[i].value;
  next[i] = { ...next[i], value: next[j].value };
  next[j] = { ...next[j], value: tmp };
  return next;
}

export function clearAllLists(lists: ListEntry[]): ListEntry[] {
  return lists.map((l) => ({ ...l, value: "" }));
}
