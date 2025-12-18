import { createBrowserRouter, RouterProvider } from "react-router-dom"
import About from "./components/About/About"
import Contact from "./components/Contact/Contact"
import Footer from "./components/Footer/Footer"
import Home from "./components/Home/Home"
import Navbar from "./components/Navbar/Navbar"
import Portfolio from "./components/Portfolio/Portfolio"
import Layout from "./components/Layout/Layout"

function App() {
  const routes = createBrowserRouter([
    {path:'', element: <Layout/> , children:[
      {index:true, element: <Home/>},
      {path:'about', element: <About/>},
      {path:'portfolio', element: <Portfolio/>},
      {path:'contact', element: <Contact/>}
    ]}
  ])
  return (
    <>
      <RouterProvider router={routes}/>
    </>
  )
}

export default App
