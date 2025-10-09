import React from "react";
import { FaDownload, FaStar } from "react-icons/fa";

const appsData = [
  {
    image: "https://cdn-icons-png.flaticon.com/512/733/733609.png",
    title: "Forest: Focus For Productivity",
    companyName: "Forest Inc.",
    id: 1,
    description: "A productivity app that helps you stay focused by planting virtual trees.",
    size: 50,
    reviews: 1200,
    ratingAvg: 4.8,
    downloads: 5000000,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/888/888879.png",
    title: "Todoist: Task Manager",
    companyName: "Todoist",
    id: 2,
    description: "Manage tasks efficiently.",
    size: 45,
    reviews: 1500,
    ratingAvg: 4.7,
    downloads: 7000000,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/888/888857.png",
    title: "Evernote: Note Organizer",
    companyName: "Evernote Corporation",
    id: 3,
    description: "Capture, organize, and share notes from anywhere.",
    size: 80,
    reviews: 1800,
    ratingAvg: 4.4,
    downloads: 7000000,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/888/888834.png",
    title: "Trello: Organize Anything",
    companyName: "Atlassian",
    id: 4,
    description: "A collaboration tool that organizes your projects into boards.",
    size: 70,
    reviews: 2000,
    ratingAvg: 4.8,
    downloads: 8000000,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/888/888868.png",
    title: "Habitica: Gamify Your Tasks",
    companyName: "Habitica Inc.",
    id: 5,
    description: "A habit-building and productivity app that uses gamification.",
    size: 60,
    reviews: 1500,
    ratingAvg: 4.6,
    downloads: 6000000,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/888/888847.png",
    title: "Google Keep: Notes & Lists",
    companyName: "Google LLC",
    id: 6,
    description: "A note-taking app that lets you capture ideas and lists.",
    size: 50,
    reviews: 2200,
    ratingAvg: 4.7,
    downloads: 9000000,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/888/888841.png",
    title: "Asana: Work Management",
    companyName: "Asana Inc.",
    id: 7,
    description: "Manage projects and tasks collaboratively.",
    size: 65,
    reviews: 900,
    ratingAvg: 4.5,
    downloads: 4500000,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/888/888846.png",
    title: "Notion: Notes, Tasks, Wiki",
    companyName: "Notion Labs",
    id: 8,
    description: "All-in-one workspace for notes, tasks, wikis, and databases.",
    size: 75,
    reviews: 1400,
    ratingAvg: 4.6,
    downloads: 6000000,
  }
];

const Picture = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {appsData.map((app) => (
        <div
          key={app.id}
          className="border border-gray-300 rounded-xl p-2 text-left hover:shadow-md transition"
        >
          <img
            src={app.image}
            alt={app.title}
            className="w-full h-40 object-cover rounded-lg mb-2"
          />
          <p className="text-sm font-semibold text-gray-800 truncate">{app.title}</p>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span className="flex items-center gap-1 text-green-600">
              <FaDownload size={10} /> {(app.downloads / 1000000).toFixed(0)}M
            </span>
            <span className="flex items-center gap-1 text-orange-500">
              <FaStar size={10} /> {app.ratingAvg.toFixed(1)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Picture;
