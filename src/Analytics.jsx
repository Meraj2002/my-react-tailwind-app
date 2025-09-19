import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
} from "chart.js";
import { getStoredData } from "./utils/storage"; // Connects to Data Entry data
import logo from './assets/logo.png'; // Adjust the path as necessary

ChartJS.register(
  ArcElement,      // <-- Add this line!
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale
);

const Analytics = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = getStoredData();
    setData(stored || []);
  }, []);

  const categoryCount = { environmental: 0, social: 0, governance: 0 };
  const trendMap = {};

  data.forEach(({ category, timestamp }) => {
    if (categoryCount[category]) categoryCount[category]++;
    const date = new Date(timestamp).toLocaleDateString();
    trendMap[date] = (trendMap[date] || 0) + 1;
  });

  const pieData = {
    labels: ["Environmental", "Social", "Governance"],
    datasets: [
      {
        data: [
          categoryCount.environmental,
          categoryCount.social,
          categoryCount.governance,
        ],
        backgroundColor: ["#3a7a44", "#facc15", "#ef4444"],
        hoverOffset: 12,
      },
    ],
  };

  const lineData = {
    labels: Object.keys(trendMap),
    datasets: [
      {
        label: "Submissions Over Time",
        data: Object.values(trendMap),
        borderColor: "#3a7a44",
        backgroundColor: "#3a7a44",
        tension: 0.4,
      },
    ],
  };

  const riskColor = (val) =>
    val >= 10 ? "text-green-600" : val >= 5 ? "text-yellow-500" : "text-red-500";

  return (
    <div className="bg-gradient-to-br from-[#232946] via-[#3a7abf] to-[#5a3a8a] min-h-screen font-sans animate-gradient-x">
      <nav className="bg-gradient-to-r from-[#1b3a2d] to-[#2a4a33] flex items-center px-6 py-4 shadow-lg border-b-4 border-[#6b7bd6] backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#1b3a2d] flex items-center justify-center">
            <img alt="E-S-Genius Logo" className="w-6 h-6" src={logo} />
          </div>
          <h1 className="text-[#3a7a44] text-xl sm:text-2xl font-bold">
            E-S-Genius Tech Solutions
          </h1>
        </div>
        <ul className="ml-auto flex gap-6 text-white text-sm sm:text-base">
          <li><Link to="/" className="hover:underline">Dashboard</Link></li>
          <li><Link to="/data-entry" className="hover:underline">Data Entry</Link></li>
          <li><Link to="/reports" className="hover:underline">Reports</Link></li>
          <li><Link to="/analytics" className="bg-[#4f6a56] px-3 py-1.5 rounded">Analytics</Link></li>
          <li><Link to="/compliance" className="hover:underline">Compliance</Link></li>
        </ul>
      </nav>

      {/* Heading and Back button on same line */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-extrabold text-[#1b3a2d] mb-4 flex items-center gap-2 animate-pulse">
          <span>📊</span> Module Title
        </h2>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gradient-to-r from-[#1b3a2d] to-[#3a7a44] text-white px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_#3a7a44] hover:bg-gradient-to-r hover:from-[#3a7a44] hover:to-[#1b3a2d] cursor-pointer"
        >
          ← Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-xl p-6 border border-white/20 transition-transform duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer">
          <h2 className="text-lg font-semibold text-[#1b3a2d] mb-4">
            ESG Category Distribution
          </h2>
          <Pie data={pieData} />
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-xl p-6 border border-white/20 transition-transform duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer">
          <h2 className="text-lg font-semibold text-[#1b3a2d] mb-4">
            Submissions Trend
          </h2>
          <Line data={lineData} />
        </div>
      </div>

      <div className="mt-10 bg-white p-6 shadow rounded-lg">
        <h2 className="text-lg font-semibold text-[#1b3a2d] mb-4">
          🧠 Risk Analysis by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {["environmental", "social", "governance"].map((key, idx) => (
            <div
              key={idx}
              className="bg-[#f9fafb] border border-gray-200 p-4 rounded shadow-sm text-center"
            >
              <h3 className="text-md font-semibold text-gray-700 capitalize">
                {key}
              </h3>
              <p className={`text-xl font-bold mt-2 ${riskColor(categoryCount[key])}`}>
                {categoryCount[key]} Entries
              </p>
              <p className="text-sm mt-1 text-gray-500">
                {categoryCount[key] >= 10
                  ? "Low Risk"
                  : categoryCount[key] >= 5
                  ? "Moderate Risk"
                  : "High Risk"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
