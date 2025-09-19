import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveData, saveMultiple } from "./utils/storage";
import { Link, useNavigate } from "react-router-dom";
import logo from './assets/logo.png'; // Adjust the path as necessary

function DataEntry() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: "",
    metric: "",
    value: "",
    description: "",
  });

  const [dragOver, setDragOver] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.category || !formData.metric || !formData.value || !formData.description) {
      alert("Please fill in all fields.");
      return;
    }
    saveData({ ...formData, category: formData.category.toLowerCase(), status: "Pending", timestamp: new Date().toISOString() });
    alert("Data saved successfully");
    setFormData({ category: "", metric: "", value: "", description: "" });
    
  };

  const handleFileUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const workbook = XLSX.read(event.target.result, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(sheet);
      const formatted = jsonData.map((row) => ({
        category: row.Category || "",
        metric: row.Metric || "",
        value: row.Value || "",
        description: row.Description || "",
        status: "Pending",
        timestamp: new Date().toISOString(),
      }));
      saveMultiple(formatted);
      alert(`${formatted.length} entries imported successfully.`);
    };
    reader.readAsBinaryString(file);
  };

  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (!file || (!file.name.endsWith(".xlsx") && !file.name.endsWith(".csv"))) {
      alert("Only .xlsx or .csv files are supported.");
      return;
    }
    handleFileUpload(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  return (
    <div className="bg-gradient-to-br from-[#232946] via-[#3a7abf] to-[#5a3a8a] min-h-screen font-sans animate-gradient-x">
      {/* Navbar */}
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
          <li><Link to="/dashboard" className="hover:underline">Dashboard</Link></li>
          <li><Link to="/data-entry" className="bg-[#4f6a56] px-3 py-1.5 rounded">Data Entry</Link></li>
          <li><Link to="/reports" className="hover:underline">Reports</Link></li>
          <li><Link to="/analytics" className="hover:underline">Analytics</Link></li>
          <li><Link to="/compliance" className="hover:underline">Compliance</Link></li>
        </ul>
      </nav>

      <main className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-xl shadow relative">
        {/* Back to Dashboard button at top right */}
        <button
          onClick={() => navigate("/dashboard")}
          className="absolute top-6 right-8 bg-[#3a7a44] text-white px-4 py-2 rounded hover:bg-[#2a4a33] shadow"
        >
          ← Back to Dashboard
        </button>
        <h2 className="text-2xl font-extrabold text-[#1b3a2d] mb-4 flex items-center gap-2 animate-pulse">
          <span>📊</span> Manual ESG Data Entry
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2"
            >
              <option value="">Select a category</option>
              <option value="Environmental">Environmental</option>
              <option value="Social">Social</option>
              <option value="Governance">Governance</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Metric</label>
            <input
              type="text"
              name="metric"
              value={formData.metric}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2"
              placeholder="e.g., Carbon Emissions Reduction"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
            <input
              type="text"
              name="value"
              value={formData.value}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2"
              placeholder="e.g., 15%"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2 h-24"
              placeholder="Describe the metric..."
            />
          </div>

          <div className="pt-4">
            <button type="submit" className="bg-gradient-to-r from-[#1b3a2d] to-[#3a7a44] text-white px-6 py-2 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_#3a7a44] hover:bg-gradient-to-r hover:from-[#3a7a44] hover:to-[#1b3a2d] cursor-pointer">
              Submit Data
            </button>
          </div>
        </form>

        {/* Enhanced File Upload - Wider & Shorter */}
        <div className="mt-10 border-t pt-8">
          <h3 className="text-lg font-bold text-[#1b3a2d] mb-4 flex items-center gap-2">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-blue-500">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 16V4m0 12l-4-4m4 4l4-4M4 20h16" />
            </svg>
            Upload Excel/CSV File
          </h3>
          <div
            onDrop={onDrop}
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            className={`transition-all duration-200 border ${dragOver ? "border-blue-500 bg-blue-50 shadow-lg scale-105" : "border-gray-200 bg-white"} rounded-xl flex flex-col sm:flex-row items-center justify-between px-10 py-3 max-w-2xl mx-auto cursor-pointer`}
            style={{ minHeight: 60 }}
          >
            <div className="flex items-center gap-4 w-full">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-blue-400">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 16V4m0 12l-4-4m4 4l4-4M4 20h16" />
              </svg>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full">
                <p className="text-sm text-gray-700 font-medium mb-0">
                  Drag & drop your <span className="font-semibold text-blue-600">.xlsx</span> or <span className="font-semibold text-green-600">.csv</span> file here
                </p>
                <span className="hidden sm:inline text-xs text-gray-400">or</span>
                <label className="inline-block bg-[#3a7a44] hover:bg-[#265c2c] text-white px-4 py-1.5 rounded-lg cursor-pointer font-semibold transition text-xs shadow mb-0">
                  Browse File
                  <input
                    type="file"
                    accept=".xlsx,.csv"
                    onChange={onFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 justify-center sm:justify-end mt-2 sm:mt-0">
              <span className="text-xs text-gray-500">Columns:</span>
              <code className="bg-gray-100 px-1 py-0.5 rounded text-xs border border-gray-200">Category</code>
              <code className="bg-gray-100 px-1 py-0.5 rounded text-xs border border-gray-200">Metric</code>
              <code className="bg-gray-100 px-1 py-0.5 rounded text-xs border border-gray-200">Value</code>
              <code className="bg-gray-100 px-1 py-0.5 rounded text-xs border border-gray-200">Description</code>
              <span className="text-xs text-gray-400 ml-2">Max: 2MB</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DataEntry;
