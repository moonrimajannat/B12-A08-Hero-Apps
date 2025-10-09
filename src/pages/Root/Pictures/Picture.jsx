import React from "react";
import { FaDownload, FaStar } from "react-icons/fa";

import forest from "/assets/forest.webp";
import smplan from "/assets/smplan.webp";
import flip from "/assets/flip.webp";
import pomocat from "/assets/pomocat.webp";
import timeplanner from "/assets/timeplanner.webp";
import morningHabits from "/assets/morning-habits.webp";
import focusPlant from "/assets/focusPlant.png";
import alarmy from "/assets/alarmy.png";
const appsData = [
  {
    id: 1,
    image: forest,
    title: "Forest: Focus For Productivity",
    companyName: "Seekr Technologies",
    description: "Stay focused by planting virtual trees that grow while you work.",
    size: 35,
    reviews: 12500,
    ratingAvg: 4.8,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 250 },
      { name: "2 star", count: 400 },
      { name: "3 star", count: 1200 },
      { name: "4 star", count: 3200 },
      { name: "5 star", count: 9450 },
    ],
  },
  {
    id: 2,
    image: smplan,
    title: "SmPlan: ToDo List With Reminder",
    companyName: "NextMind Labs",
    description:
      "Organize tasks efficiently with smart reminders and daily planning tools.",
    size: 28,
    reviews: 8500,
    ratingAvg: 4.6,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 100 },
      { name: "2 star", count: 200 },
      { name: "3 star", count: 800 },
      { name: "4 star", count: 2500 },
      { name: "5 star", count: 4900 },
    ],
  },
  {
    id: 3,
    image: flip,
    title: "FLIP - Focus Timer For Study",
    companyName: "Flip Dev Studio",
    description:
      "Boost concentration and track study time effectively with Pomodoro sessions.",
    size: 42,
    reviews: 11000,
    ratingAvg: 4.7,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 300 },
      { name: "2 star", count: 400 },
      { name: "3 star", count: 900 },
      { name: "4 star", count: 2800 },
      { name: "5 star", count: 6600 },
    ],
  },
  {
    id: 4,
    image: pomocat,
    title: "Pomocat – Cute Pomodoro Timer",
    companyName: "CatWorks Inc.",
    description:
      "Cute cat animations to keep you productive with timed focus sessions.",
    size: 30,
    reviews: 9600,
    ratingAvg: 4.9,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 200 },
      { name: "2 star", count: 300 },
      { name: "3 star", count: 600 },
      { name: "4 star", count: 2100 },
      { name: "5 star", count: 6400 },
    ],
  },
  {
    id: 5,
    image: timeplanner,
    title: "Time Planner: Schedule & Tasks",
    companyName: "Planify Ltd.",
    description:
      "Advanced scheduling and productivity planner with cloud sync support.",
    size: 33,
    reviews: 7200,
    ratingAvg: 4.5,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 300 },
      { name: "2 star", count: 500 },
      { name: "3 star", count: 900 },
      { name: "4 star", count: 2300 },
      { name: "5 star", count: 4200 },
    ],
  },
  {
    id: 6,
    image: morningHabits,
    title: "Morning Habits – Daily Routine",
    companyName: "Habitify Apps",
    description:
      "Track your morning routines and build healthy daily habits effortlessly.",
    size: 25,
    reviews: 6300,
    ratingAvg: 4.4,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 400 },
      { name: "2 star", count: 600 },
      { name: "3 star", count: 1000 },
      { name: "4 star", count: 2100 },
      { name: "5 star", count: 3200 },
    ],
  },
  {
    id: 7,
    image: focusPlant,
    title: "Focus Plant: Pomodoro Forest",
    companyName: "PIXIO Apps",
    description:
      "Turn your focus sessions into a beautiful virtual forest that grows with you.",
    size: 40,
    reviews: 9400,
    ratingAvg: 4.8,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 300 },
      { name: "2 star", count: 400 },
      { name: "3 star", count: 700 },
      { name: "4 star", count: 2100 },
      { name: "5 star", count: 5900 },
    ],
  },
  {
    id: 8,
    image: alarmy,
    title: "Alarmy – Alarm Clock & Sleep",
    companyName: "Delight Room Co.",
    description:
      "A smart alarm clock that helps you wake up fresh and stay focused all day.",
    size: 38,
    reviews: 15000,
    ratingAvg: 4.9,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 200 },
      { name: "2 star", count: 300 },
      { name: "3 star", count: 800 },
      { name: "4 star", count: 2600 },
      { name: "5 star", count: 9100 },
    ],
  },
];

const Picture = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {appsData.map((app) => (
        <div
          key={app.id}
          className="border border-gray-300 rounded-xl p-2 text-left hover:shadow-md transition bg-white"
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
