export interface CompareOptions {
  trimWhitespace: boolean;
  ignoreCase: boolean;
  ignoreEmpty: boolean;
}

export interface CompareStats {
  totalA: number;
  totalB: number;
  uniqueA: number;
  uniqueB: number;
  duplicatesA: number;
  duplicatesB: number;
  intersectionSize: number;
  onlyASize: number;
  onlyBSize: number;
  overlapPercentA: number;
  overlapPercentB: number;
}

export interface CompareResult {
  intersection: string[];
  onlyA: string[];
  onlyB: string[];
  stats: CompareStats;
}

function parseList(raw: string, options: CompareOptions): string[] {
  let lines = raw.split("\n");
  if (options.trimWhitespace) {
    lines = lines.map((l) => l.trim());
  }
  if (options.ignoreEmpty) {
    lines = lines.filter((l) => l.length > 0);
  }
  return lines;
}

function normalize(s: string, ignoreCase: boolean): string {
  return ignoreCase ? s.toLowerCase() : s;
}

export function compareLists(
  rawA: string,
  rawB: string,
  options: CompareOptions
): CompareResult {
  const listA = parseList(rawA, options);
  const listB = parseList(rawB, options);

  const setA = new Set(listA.map((s) => normalize(s, options.ignoreCase)));
  const setB = new Set(listB.map((s) => normalize(s, options.ignoreCase)));

  const intersection: string[] = [];
  const seen = new Set<string>();
  for (const item of listA) {
    const key = normalize(item, options.ignoreCase);
    if (setB.has(key) && !seen.has(key)) {
      intersection.push(item);
      seen.add(key);
    }
  }

  const onlyA: string[] = [];
  const seenA = new Set<string>();
  for (const item of listA) {
    const key = normalize(item, options.ignoreCase);
    if (!setB.has(key) && !seenA.has(key)) {
      onlyA.push(item);
      seenA.add(key);
    }
  }

  const onlyB: string[] = [];
  const seenB = new Set<string>();
  for (const item of listB) {
    const key = normalize(item, options.ignoreCase);
    if (!setA.has(key) && !seenB.has(key)) {
      onlyB.push(item);
      seenB.add(key);
    }
  }

  const uniqueA = new Set(listA.map((s) => normalize(s, options.ignoreCase)))
    .size;
  const uniqueB = new Set(listB.map((s) => normalize(s, options.ignoreCase)))
    .size;

  const stats: CompareStats = {
    totalA: listA.length,
    totalB: listB.length,
    uniqueA,
    uniqueB,
    duplicatesA: listA.length - uniqueA,
    duplicatesB: listB.length - uniqueB,
    intersectionSize: intersection.length,
    onlyASize: onlyA.length,
    onlyBSize: onlyB.length,
    overlapPercentA: uniqueA > 0 ? (intersection.length / uniqueA) * 100 : 0,
    overlapPercentB: uniqueB > 0 ? (intersection.length / uniqueB) * 100 : 0,
  };

  return { intersection, onlyA, onlyB, stats };
}
