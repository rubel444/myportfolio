import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import AnimatedCursor from "react-animated-cursor";
import Header from "./Pages/Header/Header.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NavSlider from "./Pages/NavSlider/NavSlider.jsx";
import About from "./Pages/About/About.jsx";
import Blogs from "./Pages/Blogs/Blogs.jsx";
import Contact from "./Pages/Contact/Contact.jsx";
import Protfolio from "./Pages/Protfolio/Protfolio.jsx";

const router = createBrowserRouter([
 
  {
    path: "/",
    element: <App></App>,
  },
  {
    path: "/menu",
    element: <NavSlider></NavSlider>,
  },
  {
    path: "/about",
    element: <About></About>,
  },
  {
    path: "/blog",
    element: <Blogs></Blogs>,
  },
  {
    path: "/protfolio",
    element: <Protfolio></Protfolio>,
  },
  {
    path: "/contact",
    element: <Contact></Contact>,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AnimatedCursor></AnimatedCursor>
    <RouterProvider router={router} />
  </React.StrictMode>
);
