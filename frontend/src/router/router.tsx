import { createHashRouter } from "react-router";
import HomePage from "../pages/HomePage";
import DefaultLayout from "../layouts/DefaultLayout";
import SettingsPage from "../pages/SettingsPage";

const router = createHashRouter([
  {
    // path: "/",
    Component: DefaultLayout,
    children: [
        {
            index: true,
            Component: HomePage
        },
        {
            path: "settings",
            Component: SettingsPage
        },
    ]
  },
]);


export default router;
