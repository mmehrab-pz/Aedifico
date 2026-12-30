"use client";
import React from "react";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/dashboard-ui/chart";
import { Label, Pie, PieChart } from "recharts";

const chartData = [
  { title: "Confirmed", Reservations: 180, fill: "var(--color-Confirmed)" },
  { title: "Checked In", Reservations: 62, fill: "var(--color-CheckedIn)" },
  { title: "Checked Out", Reservations: 120, fill: "var(--color-CheckedOut)" },
];
const chartConfig = {
  Reservations: {
    label: "Reservations",
  },
  Confirmed: {
    label: "Confirmed",
    color: "var(--chart-1)",
  },
  CheckedIn: {
    label: "Checked In",
    color: "var(--chart-2)",
  },
  CheckedOut: {
    label: "Checked Out",
    color: "var(--chart-3)",
  },
};

export default function ReservationsChart() {
  const totalReservations = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.Reservations, 0);
  }, []);

  return (
    <div className="w-full max-w-125 h-100 rounded-[12px] bg-background border border-border p-6">
      <h2 className="capitalize text-[16px] font-semibold text-foreground">
        Reservations
      </h2>
      <div className="">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart className="flex">
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="Reservations"
              nameKey="title"
              innerRadius={60}
              strokeWidth={5}
            >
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
                          className="fill-foreground text-3xl font-bold"
                        >
                          {totalReservations.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Reservations
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </div>
      <div className="text-center">
        <h2 className="text-[30px] font-semibold text-card-foreground">
          $86,000
        </h2>
        <h6 className="text-[14px] font-normal text-muted-foreground capitalize">
          Total Sales This Week
        </h6>
      </div>
    </div>
  );
}

