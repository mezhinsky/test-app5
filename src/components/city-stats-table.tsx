import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import rawData from "@/data/task1-data.json";

interface CityStats {
  city: string;
  fact: number;
  plan: number;
  percentage: number;
  median: number;
}

function calcMedian(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

function calcCityStats(): CityStats[] {
  const grouped = new Map<string, { facts: number[]; plans: number[] }>();

  for (const row of rawData) {
    const entry = grouped.get(row.city) ?? { facts: [], plans: [] };
    entry.facts.push(row.fact);
    entry.plans.push(row.plan);
    grouped.set(row.city, entry);
  }
  return Array.from(grouped, ([city, { facts, plans }]) => {
    const fact = facts.reduce((a, b) => a + b, 0);
    const plan = plans.reduce((a, b) => a + b, 0);
    return {
      city,
      fact,
      plan,
      percentage: Math.round((fact / plan) * 100),
      median: calcMedian(facts),
    };
  });
}

const stats = calcCityStats();

export function CityStatsTable() {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead />
            <TableHead className="text-center">% вып</TableHead>
            <TableHead className="text-center">Факт</TableHead>
            <TableHead className="text-center">Медиана</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stats.map((row) => (
            <TableRow key={row.city}>
              <TableCell className="font-medium">{row.city}</TableCell>
              <TableCell className="text-center">
                {row.percentage < 80 && (
                  <span className="text-destructive font-bold mr-1">!</span>
                )}
                {row.percentage}%
              </TableCell>
              <TableCell className="text-center">{row.fact}</TableCell>
              <TableCell className="text-center">{row.median}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
