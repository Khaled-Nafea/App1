import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./Componants/Layout/Layout"  
import About from "./Componants/About/About"
import Portfolio from "./Componants/Portfolio/Portfolio"
import Contact from "./Componants/Contact/Contact"
import StartFramework from './Componants/StartFramework/StartFramework'


export default function App() {
    const router = createBrowserRouter([{
    path: "/",
    element: <Layout />,
    children: [
        {index: true, element: <StartFramework/>},
        {path: "about", element: <About />},
        {path: "portfolio", element: <Portfolio />},
        {path: "contact", element: <Contact />},
    ]
}])

  return <RouterProvider router={router} />
}
