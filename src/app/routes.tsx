import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Life } from "./components/Life";
import { Literature } from "./components/Literature";
import { Publications } from "./components/Publications";
import { Speeches } from "./components/Speeches";
import { Gallery } from "./components/Gallery";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "life", Component: Life },
      { path: "literature", Component: Literature },
      { path: "publications", Component: Publications },
      { path: "speeches", Component: Speeches },
      { path: "gallery", Component: Gallery },
    ],
  },
]);
