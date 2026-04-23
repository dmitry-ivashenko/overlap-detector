export interface CompareOptions {
  trimWhitespace: boolean;
  ignoreCase: boolean;
  ignoreEmpty: boolean;
}

export interface ListStats {
  label: string;
  total: number;
  unique: number;
  duplicates: number;
}

export interface MultiCompareStats {
  lists: ListStats[];
  intersectionSize: number;
  overlapPercents: number[]; // intersection / unique_i * 100
}

export interface MultiCompareResult {
  intersection: string[];
  onlyIn: string[][]; // onlyIn[i] = items unique to list i
  stats: MultiCompareStats;
}

// Backward-compatible 2-list types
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

function uniqueItems(
  list: string[],
  allOtherSets: Set<string>[],
  ignoreCase: boolean
): string[] {
  const result: string[] = [];
  const seen = new Set<string>();
  for (const item of list) {
    const key = normalize(item, ignoreCase);
    if (seen.has(key)) continue;
    seen.add(key);
    const inAny = allOtherSets.some((s) => s.has(key));
    if (!inAny) result.push(item);
  }
  return result;
}

export function compareMultipleLists(
  rawLists: { label: string; value: string }[],
  options: CompareOptions
): MultiCompareResult {
  const parsed = rawLists.map((l) => parseList(l.value, options));
  const sets = parsed.map(
    (list) => new Set(list.map((s) => normalize(s, options.ignoreCase)))
  );

  // Intersection of all lists
  const intersection: string[] = [];
  if (parsed.length > 0) {
    const seen = new Set<string>();
    for (const item of parsed[0]) {
      const key = normalize(item, options.ignoreCase);
      if (seen.has(key)) continue;
      seen.add(key);
      if (sets.every((s) => s.has(key))) {
        intersection.push(item);
      }
    }
  }

  // Unique to each list (not in any other list)
  const onlyIn = parsed.map((list, i) => {
    const others = sets.filter((_, j) => j !== i);
    return uniqueItems(list, others, options.ignoreCase);
  });

  const listStats: ListStats[] = parsed.map((list, i) => {
    const unique = sets[i].size;
    return {
      label: rawLists[i].label,
      total: list.length,
      unique,
      duplicates: list.length - unique,
    };
  });

  const overlapPercents = listStats.map((ls) =>
    ls.unique > 0 ? (intersection.length / ls.unique) * 100 : 0
  );

  return {
    intersection,
    onlyIn,
    stats: {
      lists: listStats,
      intersectionSize: intersection.length,
      overlapPercents,
    },
  };
}

// Backward-compatible wrapper for 2 lists
export function compareLists(
  rawA: string,
  rawB: string,
  options: CompareOptions
): CompareResult {
  const multi = compareMultipleLists(
    [
      { label: "A", value: rawA },
      { label: "B", value: rawB },
    ],
    options
  );

  return {
    intersection: multi.intersection,
    onlyA: multi.onlyIn[0],
    onlyB: multi.onlyIn[1],
    stats: {
      totalA: multi.stats.lists[0].total,
      totalB: multi.stats.lists[1].total,
      uniqueA: multi.stats.lists[0].unique,
      uniqueB: multi.stats.lists[1].unique,
      duplicatesA: multi.stats.lists[0].duplicates,
      duplicatesB: multi.stats.lists[1].duplicates,
      intersectionSize: multi.stats.intersectionSize,
      onlyASize: multi.onlyIn[0].length,
      onlyBSize: multi.onlyIn[1].length,
      overlapPercentA: multi.stats.overlapPercents[0],
      overlapPercentB: multi.stats.overlapPercents[1],
    },
  };
}
