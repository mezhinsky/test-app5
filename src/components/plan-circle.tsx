"use client";

import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import rawData from "@/data/task1-data.json";

const totalFact = rawData.reduce((sum, row) => sum + row.fact, 0);
const totalPlan = rawData.reduce((sum, row) => sum + row.plan, 0);
const percentage = Math.min((totalFact / totalPlan) * 100, 100);
const endAngle = (percentage / 100) * 360;

const chartData = [
  { name: "fact", value: percentage, fill: "var(--color-fact)" },
];

const chartConfig = {
  value: {
    label: "Выполнение",
  },
  fact: {
    label: "Факт/План",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function PlanCircle() {
  return (
    <Card className="flex flex-col w-[350px]">
      <CardHeader className="items-center pb-0">
        <CardTitle>Выполнение плана</CardTitle>
        <CardDescription>
          Факт: {totalFact} / План: {totalPlan}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadialBarChart
            data={chartData}
            startAngle={90}
            endAngle={90 - endAngle}
            innerRadius={80}
            outerRadius={140}
          >
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              className="first:fill-muted last:fill-background"
              polarRadius={[86, 74]}
            />
            <RadialBar dataKey="value" background cornerRadius={10} />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-4xl font-bold"
                        >
                          {percentage.toFixed(1)}%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Факт / План
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
