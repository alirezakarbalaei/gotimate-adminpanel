"use client";

import { Line } from "react-chartjs-2";
import type { ChartData } from "chart.js";

interface LineChartProps {
  data: ChartData<"line">;
}

const LineChart = ({ data }: LineChartProps) => {
  return (
    <div>
      <Line data={data} />
    </div>
  );
};

export default LineChart;
