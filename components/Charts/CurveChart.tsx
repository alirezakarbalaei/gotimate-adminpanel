"use client";

import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as Chartjs,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
} from "chart.js";

Chartjs.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function CurveChart() {
  const [chartData, setChartData] = useState<ChartData<"line">>({
    datasets: [],
  });
  const [chartOptions, setChartOptions] = useState<ChartOptions<"line">>({});

  useEffect(() => {
    setChartData({
      labels: ["Sun", "Mon", "Tues", "Wed", "Thurs", "Fri", "Sat"],
      datasets: [
        {
          data: [0, 20, 5, 20, 2, 18, 8],
          borderColor: "#1F2D3D",
          backgroundColor: "rgb(53, 162, 235, 0.4)",
          pointRadius: 5,
          pointStyle: "circle",
          pointBorderColor: "#1F2D3D",
          pointBackgroundColor: "#ffffff",
          tension: 0.5,
        },
      ],
    });

    setChartOptions({
      plugins: {
        legend: {
          display: false,
        },
        title: {
          display: true,
        },
      },
      scales: {
        x: {
          grid: {
            display: false, // Remove the x-axis gridlines
          },
        },
        y: {
          grid: {
            display: false, // Remove the y-axis gridlines
          },
        },
      },
      maintainAspectRatio: false,
      responsive: true,
    });
  }, []);

  return (
    <section>
      <Line data={chartData} options={chartOptions} />
    </section>
  );
}
