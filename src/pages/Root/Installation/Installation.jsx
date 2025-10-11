import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaDownload, FaStar } from "react-icons/fa";

const LoadingSpinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
    <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const storedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
    setInstalledApps(storedApps);
  }, []);

  const handleUninstall = (id) => {
    setLoading(true);
    setTimeout(() => {
      const updated = installedApps.filter((app) => app.id !== id);
      setInstalledApps(updated);
      localStorage.setItem("installedApps", JSON.stringify(updated));
      toast.info("App uninstalled successfully!");
      setLoading(false);
    }, 500);
  };

  const handleSortChange = (order) => {
    setSortOrder(order);
    setLoading(true);
    setTimeout(() => {
      let sortedApps = [...installedApps];
      if (order === "high-low") {
        sortedApps.sort((a, b) => b.downloads - a.downloads);
      } else if (order === "low-high") {
        sortedApps.sort((a, b) => a.downloads - b.downloads);
      }
      setInstalledApps(sortedApps);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="flex flex-col items-center justify-start px-4 py-10 bg-gray-50 relative min-h-screen">
      {loading && <LoadingSpinner />}
      <ToastContainer position="bottom-right" autoClose={3000} />

      <h1 className="text-3xl font-bold text-gray-800 text-center">
        Your Installed Apps
      </h1>
      <p className="text-gray-500 text-center mt-1 mb-6">
        Apps installed from AppDetails page
      </p>

      <div className="flex items-center justify-between w-full max-w-4xl mt-6 mb-4">
        <p className="text-gray-700 font-medium">
          {installedApps.length} App{installedApps.length !== 1 && "s"} Found
        </p>

        <select
          value={sortOrder}
          onChange={(e) => handleSortChange(e.target.value)}
          className="border border-gray-300 rounded-md px-4 py-2 text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2"
        >
          <option value="">Sort by Downloads</option>
          <option value="high-low">High - Low</option>
          <option value="low-high">Low - High</option>
        </select>
      </div>

      <div className="w-full max-w-5xl space-y-4">
        {installedApps.length === 0 ? (
          <div className="text-center text-gray-500 py-10 bg-white rounded-lg shadow">
            No installed apps yet.
          </div>
        ) : (
          installedApps.map((app) => (
            <div
              key={app.id}
              className="flex items-center justify-between bg-white p-4 rounded-lg shadow hover:shadow-md transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-16 h-16 rounded-md object-cover bg-gray-100"
                />
                <div>
                  <p className="font-semibold text-gray-800 text-base">
                    {app.title}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                    <span className="flex items-center gap-1 text-green-600">
                      <FaDownload size={14} /> {(app.downloads / 1000000).toFixed(1)}M
                    </span>
                    <span className="flex items-center gap-1 text-orange-500">
                      <FaStar size={14} /> {app.ratingAvg}
                    </span>
                    <span className="text-gray-500">{app.size}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleUninstall(app.id)}
                className="bg-green-500 text-white px-4 py-1.5 rounded-md hover:bg-green-600 transition"
              >
                Uninstall
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Installation;
