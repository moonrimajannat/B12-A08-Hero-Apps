import React, { useState, useEffect } from "react";
import ErrorApp from "../../ErrorApp/ErrorApp";
import { useNavigate, NavLink } from "react-router-dom";

import forest from "/assets/forest.webp";
import smplan from "/assets/smplan.webp";
import flip from "/assets/flip.webp";
import pomocat from "/assets/pomocat.webp";
import timeplanner from "/assets/timeplanner.webp";
import morningHabits from "/assets/morning-habits.webp";
import focusPlant from "/assets/focusPlant.png";
import alarmy from "/assets/alarmy.png";
import spotify from "/assets/spotify.png";
import duolingo from "/assets/duolingo.png";
import kindle from "/assets/kindle.jpeg";
import notion from "/assets/notion.png";
import calm from "/assets/calm.jpeg";
import headspace from "/assets/headspace.jpeg";
import todolist from "/assets/todolist.png";
import evernote from "/assets/evernote.png";
import trello from "/assets/trello.jpeg";
import zoom from "/assets/zoom.png";
import slack from "/assets/slack.png";
import googlekeep from "/assets/googlekeep.png";

const allAppsData = [
  { id: 1, image: forest, title: "Forest: Focus For Productivity", description: "Stay focused by planting virtual trees that grow while you work.", size: 35, reviews: 12500, ratingAvg: 4.8, downloads: 9000000 },
  { id: 2, image: smplan, title: "SmPlan: ToDo List With Reminder", description: "Organize tasks efficiently with smart reminders and daily planning tools.", size: 28, reviews: 8500, ratingAvg: 4.6, downloads: 9000000 },
  { id: 3, image: flip, title: "FLIP - Focus Timer For Study", description: "Boost concentration and track study time effectively with Pomodoro sessions.", size: 42, reviews: 11000, ratingAvg: 4.7, downloads: 9000000 },
  { id: 4, image: pomocat, title: "Pomocat – Cute Pomodoro Timer", description: "Cute cat animations to keep you productive with timed focus sessions.", size: 30, reviews: 9600, ratingAvg: 4.9, downloads: 9000000 },
  { id: 5, image: timeplanner, title: "Time Planner: Schedule & Tasks", description: "Advanced scheduling and productivity planner with cloud sync support.", size: 33, reviews: 7200, ratingAvg: 4.5, downloads: 9000000 },
  { id: 6, image: morningHabits, title: "Morning Habits – Daily Routine", description: "Track your morning routines and build healthy daily habits effortlessly.", size: 25, reviews: 6300, ratingAvg: 4.4, downloads: 9000000 },
  { id: 7, image: focusPlant, title: "Focus Plant: Pomodoro Forest", description: "Turn your focus sessions into a beautiful virtual forest that grows with you.", size: 40, reviews: 9400, ratingAvg: 4.8, downloads: 9000000 },
  { id: 8, image: alarmy, title: "Alarmy – Alarm Clock & Sleep", description: "A smart alarm clock that helps you wake up fresh and stay focused all day.", size: 38, reviews: 15000, ratingAvg: 4.9, downloads: 9000000 },
  { id: 9, image: spotify, title: "Spotify: Music & Podcasts", description: "Stream millions of songs and podcasts for free.", size: 60, reviews: 50000, ratingAvg: 4.6, downloads: 250000000 },
  { id: 10, image: duolingo, title: "Duolingo: Language Learning", description: "Learn languages with fun and interactive lessons.", size: 35, reviews: 32000, ratingAvg: 4.8, downloads: 150000000 },
  { id: 11, image: kindle, title: "Kindle: Read eBooks, Magazines", description: "Read thousands of eBooks and magazines anytime.", size: 38, reviews: 25000, ratingAvg: 4.6, downloads: 100000000 },
  { id: 12, image: notion, title: "Notion: Notes, Tasks, Wikis", description: "All-in-one workspace to write, plan, and get organized.", size: 55, reviews: 30000, ratingAvg: 4.7, downloads: 10000000 },
  { id: 13, image: calm, title: "Calm: Meditation & Sleep", description: "Relax with guided meditations, sleep stories, and calming music.", size: 45, reviews: 40000, ratingAvg: 4.7, downloads: 50000000 },
  { id: 14, image: headspace, title: "Headspace: Mindfulness & Sleep", description: "Learn meditation, mindfulness, and sleep better with expert guides.", size: 50, reviews: 35000, ratingAvg: 4.6, downloads: 40000000 },
  { id: 15, image: todolist, title: "Todolist: To-Do List & Tasks", description: "Organize your work and life with powerful task management tools.", size: 30, reviews: 20000, ratingAvg: 4.5, downloads: 25000000 },
  { id: 16, image: evernote, title: "Evernote: Notes & Tasks", description: "Capture ideas, notes, and tasks to stay productive on the go.", size: 40, reviews: 18000, ratingAvg: 4.4, downloads: 20000000 },
  { id: 17, image: trello, title: "Trello: Organize Anything", description: "Visual boards to manage projects and collaborate with your team.", size: 35, reviews: 22000, ratingAvg: 4.6, downloads: 30000000 },
  { id: 18, image: zoom, title: "Zoom: Video Conferencing", description: "Reliable video meetings and webinars for business and personal use.", size: 55, reviews: 60000, ratingAvg: 4.7, downloads: 150000000 },
  { id: 19, image: slack, title: "Slack: Team Collaboration", description: "Team messaging and collaboration to streamline your workflow.", size: 50, reviews: 28000, ratingAvg: 4.6, downloads: 100000000 },
  { id: 20, image: googlekeep, title: "Google Keep: Notes & Lists", description: "Quickly capture ideas and organize your notes with Google Keep.", size: 25, reviews: 32000, ratingAvg: 4.5, downloads: 120000000 },
];

export default function AllApps() {
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [filteredApps, setFilteredApps] = useState(allAppsData);


  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const filtered = allAppsData.filter((app) =>
        app.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredApps(filtered);
      setLoading(false);
    }, 400); 

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <div className="relative all-apps px-5 py-8">
      <h1 className="text-3xl font-bold text-center mt-6 mb-3">
        Our All Applications
      </h1>
      <p className="text-center text-gray-500 mb-6">
        Explore all apps developed by us. We code for millions.
      </p>

    
      <div className="flex justify-between items-center mb-6">
        <span className="font-bold">{filteredApps.length} Apps Found</span>
        <input
          type="text"
          placeholder="Search Apps..."
          className="border p-2 rounded w-60"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

    
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col justify-center items-center bg-white/50">
          <div className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mb-2"
               style={{ borderImage: "linear-gradient(to right, #10B981, #3B82F6) 1", borderImageSlice: 1 }}></div>
          <span className="text-gray-700 font-medium text-lg">Loading...</span>
        </div>
      )}

      {filteredApps.length === 0 ? (
        <ErrorApp />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 relative z-0">
          {filteredApps.map((app) => (
            <NavLink
              key={app.id}
              to={`/apps/${app.id}`}
              className="block border border-gray-300 rounded-xl p-4 text-left hover:shadow-lg transition bg-white cursor-pointer"
            >
              <img
                src={app.image}
                alt={app.title}
                className="w-full h-45 object-cover rounded-lg mb-2"
              />
              <p className="text-sm font-semibold text-gray-800 truncate">
                {app.title}
              </p>
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span className="flex items-center gap-1 text-green-600">
                  <img src="/assets/icon-downloads.png" alt="" className="w-5 h-5" />
                  {(app.downloads / 1000000).toFixed(0)}M
                </span>
                <span className="flex items-center gap-1 text-orange-500">
                  <img src="/assets/icon-ratings.png" alt="" className="w-5 h-5"/>
                  {app.ratingAvg.toFixed(1)}
                </span>
              </div>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}
