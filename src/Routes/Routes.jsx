import React, { Component } from 'react'
import { createBrowserRouter} from "react-router";
 import { Root } from '../pages/Root/Root';
 import ErrorPage from '../pages/Root/Error Pages/ErrorPages';
 import Home from '../pages/Root/Home/Home';
export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage></ErrorPage>,
    children: [
        {
        index: true,
        path: "/",
        Component:Home
        }
    ]
  },
]);
