import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface TotalCountChartProps {
  countData: { title: string; value: number }[];
}

const TotalCountChart: React.FC<TotalCountChartProps> = ({ countData }) => {
  const chartData = {
    labels: countData.map((data) => data.title),
    datasets: [
      {
        label: "Total Counts",
        data: countData.map((data) => data.value),
        backgroundColor: [
          "#FF6384", // Red
          "#36A2EB", // Blue
          "#FFCE56", // Yellow
          "#9966FF", // Purple
          "#4BC0C0", // Teal
          "#FF9F40", // Orange
          "#8E5EA2", // Plum
        ],
      },
    ],
  };

  const chartOptions = {
    scales: {
      x: {
        beginAtZero: true,
        precision: 0,
      },
    },
    plugins: {
      legend: {
        position: "bottom" as const, // Use 'as const' to satisfy the type
        labels: {
          padding: 20,
          boxWidth: 20,
          font: {
            size: 14,
          },
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
};

export default TotalCountChart;
