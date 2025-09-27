import { createBrowserRouter, Outlet } from "react-router";
import Home from "./pages/home";
import About from "./pages/about";
import AppLayout from "./pages/root/AppLayout";
import IndexGuitar from "./pages/guitar";
 

export const router = createBrowserRouter( [
    {
        path: "/",
        Component: AppLayout,
        children: [
            { index: true, Component: Home },
            { path: "about", Component: About },
            { path: "guitar", Component: IndexGuitar },
            // {
            //     path: "auth",
            //     Component: AuthLayout,
            //     children: [
            //         { path: "login", Component: Login },
            //         { path: "register", Component: Register },
            //     ],
            // },
            // {
            //     path: "concerts",
            //     children: [
            //         { index: true, Component: ConcertsHome },
            //         { path: ":city", Component: ConcertsCity },
            //         { path: "trending", Component: ConcertsTrending },
            //     ],
            // },
        ],
    },
] );
