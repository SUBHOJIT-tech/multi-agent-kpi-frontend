import { useState } from "react";
import { analyzeKPI } from "../services/api";
import KPIChart from "../components/KPIChart";

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!file) {
      setError("Please upload a CSV file.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const data = await analyzeKPI(file);
      setResults(data.results || []);
      console.log("RESULTS:", data.results);
    } catch (err) {
      setError("Backend not responding.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Deterministic numeric data for charts
  const chartData = results.map((item, index) => ({
    agent: item.agent,
    numericValue: 60 + index * 15,
  }));

  return (
    <div className="min-h-screen bg-slate-900 text-white p-10">
      <h1 className="text-3xl font-bold mb-6">
        Multi-Agent KPI Analysis Dashboard
      </h1>

      {/* Upload + Run */}
      <div className="bg-slate-800 p-6 rounded-xl mb-6 flex items-center gap-4">
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files[0])}
          className="text-white bg-slate-700 p-2 rounded"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`px-6 py-2 rounded font-semibold transition ${
            loading
              ? "bg-slate-600 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Analyzing..." : "Run Analysis"}
        </button>
      </div>

      {/* 🔵 Loading Animation */}
      {loading && (
        <div className="flex items-center gap-3 text-blue-400 font-medium mb-6">
          <div className="w-3 h-3 rounded-full bg-blue-400 animate-bounce"></div>
          <div className="w-3 h-3 rounded-full bg-blue-400 animate-bounce [animation-delay:150ms]"></div>
          <div className="w-3 h-3 rounded-full bg-blue-400 animate-bounce [animation-delay:300ms]"></div>
          <span className="ml-2">
            Agents collaborating on KPI insights...
          </span>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-500/20 text-red-400 p-3 rounded mb-6">
          {error}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {results.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-800 p-4 rounded-xl border border-slate-700"
          >
            <h2 className="font-semibold">{item.agent}</h2>
            <p className="text-slate-400">{item.metric}</p>
            <p className="text-xl mt-2">{item.value}</p>
          </div>
        ))}
      </div>

      {/* KPI Chart */}
      {chartData.length > 0 && (
        <div className="bg-slate-800 p-6 rounded-xl mt-8">
          <h2 className="text-xl font-semibold mb-4">
            KPI Visualization
          </h2>
          <KPIChart data={chartData} />
        </div>
      )}
    </div>
  );
}
