import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root/Root";
import Home from "../pages/Root/Home/Home";
import Apps from "../pages/Root/Apps/Apps";
import AllApps from "../pages/Root/AllApps/AllApps";
import AppDetails from "../pages/Root/AppDetails/AppDetails";
import Installation from "../pages/Root/Installation/Installation";
import ErrorPage from "../pages/Root/Error-Pages/ErrorPages";
export const router = createBrowserRouter([
     { 
    
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/apps",
        element: <Apps />,
        loader: () => fetch("/appsData.json"), 
      },
      {
        path: "/apps/:id",
        element: <AppDetails />,
        
       },

      {
        path: "/allapps",
        element: <AllApps />,
      },
    {
        path: "/installation",
        element: <Installation />,
      },
    ],
  },
  
]);

