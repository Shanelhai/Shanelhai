import React from "react";
import Home from "../home/home";
import About from "../about/about";
import Project from "../project/project";
import Contact from "../contact/contact";
import Footer from "../footer/footer";





const ROUTES = {

    Home: {
        path: "/",
        element: <Home />,
    },
    About: {
        path: "/about",
        element: <About />,
    },
    Project: {
        path: "/project",
        element: <Project />,
    },
    Contact: {
        path: "/contact",
        element: <Contact />,
    },
    Footer: {
        path: "/footer",
        element: <Footer />,
    }
}

export default ROUTES;