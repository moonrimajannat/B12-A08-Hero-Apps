import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { appsData } from "../../Data";

const AppDetails = () => {
  const { id } = useParams();
  const app = appsData.find((a) => a.id === parseInt(id));

  const [installed, setInstalled] = useState(false);


  useEffect(() => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
    const isInstalled = installedApps.some((a) => a.id === app?.id);
    setInstalled(isInstalled);
  }, [app?.id]);

  if (!app) {
    return (
      <div className="text-center mt-16">
        <h2 className="text-xl font-semibold text-gray-600 mb-8">
          App not found 😢
        </h2>
      </div>
    );
  }

  const handleInstall = () => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");

    const isAlreadyInstalled = installedApps.some((a) => a.id === app.id);
    if (isAlreadyInstalled) {
      toast.info(`${app.title} is already installed!`);
      setInstalled(true);
      return;
    }

    const updatedApps = [...installedApps, app];
    localStorage.setItem("installedApps", JSON.stringify(updatedApps));
    setInstalled(true);
    toast.success(`${app.title} installed successfully!`);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
  
      <div className="flex flex-col lg:flex-row bg-white p-6 rounded shadow gap-6">
        <div className="flex-shrink-0">
          <img
            src={app.image}
            alt={app.title}
            className="w-40 h-40 object-cover rounded-lg"
          />
        </div>
        <div className="flex-1 space-y-4">
          <h1 className="text-2xl font-bold">{app.title}</h1>
          <p className="text-sm text-gray-800">
            Developed by <span className="text-purple-600">Productive.io</span>{" "}
            {app.developer}
          </p>

          <div className="flex items-center gap-6 text-sm text-gray-700">
            <div>
              <span className="font-semibold text-green-600">
                <img
                  src="/assets/icon-downloads.png"
                  alt=""
                  className="w-5 h-5"
                />
                {(app.downloads / 1000000).toFixed(0)}M
              </span>
              <div>Downloads</div>
            </div>
            <div>
              <span className="font-semibold text-orange-500">
                <img
                  src="/assets/icon-ratings.png"
                  alt=""
                  className="w-5 h-5"
                />
                {app.ratingAvg}
              </span>
              <div>Average Rating</div>
            </div>
            <div>
              <span className="font-semibold">
                <img src="/assets/icon-review.png" alt="" className="w-5 h-5" />
                {(app.reviews / 1000).toFixed(0)}K
              </span>
              <div>Total Reviews</div>
            </div>
          </div>

          <button
            onClick={handleInstall}
            disabled={installed}
            className={`mt-4 px-6 py-2 rounded font-medium text-white transition ${
              installed
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {installed ? "Installed" : `Install Now (${app.size} MB)`}
          </button>
        </div>
      </div>


      <div className="bg-white p-6 rounded shadow">
        <h2 className="font-semibold mb-4">Ratings</h2>
        <div style={{ width: "100%", height: 250 }}>
          <ResponsiveContainer>
            <BarChart
              data={app.ratings}
              layout="vertical"
              margin={{ top: 5, right: 30, bottom: 5, left: 20 }}
            >
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={80} />
              <Tooltip />
              <Bar dataKey="count" radius={[5, 5, 0, 0]} fill="url(#gradient)">
                <LabelList
                  dataKey="count"
                  position="right"
                  formatter={(value) => value.toLocaleString()}
                  style={{ fill: "#111", fontWeight: 600 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      
      <div className="bg-white p-6 rounded shadow">
        <h2 className="font-semibold mb-2">Description</h2>
        <p className="text-gray-700 whitespace-pre-line">{app.description}</p>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AppDetails;
