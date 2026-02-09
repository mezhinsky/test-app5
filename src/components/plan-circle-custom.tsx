import rawData from "@/data/task1-data.json";

const totalFact = rawData.reduce((sum, row) => sum + row.fact, 0);
const totalPlan = rawData.reduce((sum, row) => sum + row.plan, 0);
const percentage = Math.min((totalFact / totalPlan) * 100, 100);

const SIZE = 200;
const STROKE = 20;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const offset = CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE;

export function PlanCircleCustom() {
  return (
    <div className="flex flex-col items-center rounded-xl border bg-card text-card-foreground shadow-sm w-[350px] py-6 gap-4">
      <div className="flex flex-col items-center gap-1">
        <h3 className="font-semibold tracking-tight text-lg">
          Выполнение плана
        </h3>
        <p className="text-sm text-muted-foreground">
          Факт: {totalFact} / План: {totalPlan}
        </p>
      </div>

      <svg width={SIZE} height={SIZE} className="block">
        {/* Background circle */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--color-muted)"
          strokeWidth={STROKE}
        />
        {/* Progress circle */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--color-chart-2)"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
        {/* Percentage text */}
        <text
          x={SIZE / 2}
          y={SIZE / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-foreground text-4xl font-bold"
        >
          {percentage.toFixed(1)}%
        </text>
        <text
          x={SIZE / 2}
          y={SIZE / 2 + 24}
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-muted-foreground text-xs"
        >
          Факт / План
        </text>
      </svg>
    </div>
  );
}
