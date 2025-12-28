import { createBrowserRouter } from "react-router";
import { Menu } from "../../pages/menu/";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Menu />
    },
    {
        path: "/my-travels",
        element: <Menu />
    },
    {
        path: "/recommendations",
        element: <Menu />
    },
    {
        path: "/others-travels",
        element: <Menu />
    },
])


