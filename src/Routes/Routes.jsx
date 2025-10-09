import React from "react";
import { createBrowserRouter } from "react-router";
import { Root } from "../pages/Root/Root";
import ErrorPage from "../pages/Root/Error Pages/ErrorPages";
import Home from "../pages/Root/Home/Home";
import Apps from "../pages/Root/Apps/Apps";
import AppDetails from "../pages/Root/AppDetails/AppDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/appDetails/:id",
        loader: () => fetch("./appsData.json").then((res) => res.json()),

        Component: AppDetails,
      },
    ],
  },
]);
