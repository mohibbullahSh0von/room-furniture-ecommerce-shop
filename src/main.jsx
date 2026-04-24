import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements,RouterProvider, Route } from 'react-router'
import Layout from './Layout.jsx'
import {Home, About, Shop, Contact} from "./index.js"


const routes = createRoutesFromElements(<>
  <Route path='/' Component={Layout}>
    <Route index Component={Home} />
    <Route path='shop' Component={Shop} />
    <Route path='about' Component={About} />
    <Route path='contact' Component={Contact} />
  </Route>  

</>);

const router = createBrowserRouter(routes);


createRoot(document.getElementById('root')).render(
  <StrictMode>

  <RouterProvider router={router} />
    
  </StrictMode>,
)
