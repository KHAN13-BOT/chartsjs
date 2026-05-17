import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Direct", value: 40 },
  { name: "Organic Search", value: 30 },
  { name: "Social Media", value: 20 },
  { name: "Referral", value: 10 },
];

const COLORS = ["#4F46E5", "#818CF8", "#34D399", "#38BDF8"];

export default function TopChannels() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-full">
      
      <h2 className="text-lg font-semibold mb-4">
        Top Channels
      </h2>

      <div className="flex items-center justify-between">

        {/* Chart */}
        <div className="w-1/2 h-52">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={60}
                outerRadius={80}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center Text */}
          <div className="relative -top-28 text-center">
            <h1 className="text-2xl font-bold">
              76,489
            </h1>
            <p className="text-gray-500 text-sm">
              Total
            </p>
          </div>
        </div>

        {/* Labels */}
        <div className="space-y-4">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              ></div>

              <p className="text-sm text-gray-600">
                {item.name}
              </p>

              <span className="text-sm font-medium">
                {item.value}%
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}