import React from 'react'
import { createBrowserRouter} from "react-router";
 import { Root } from '../pages/Root/Root';
 import ErrorPage from '../pages/Root/Error Pages/ErrorPages';
export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage></ErrorPage>
  },
]);
