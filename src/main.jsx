import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import App from './App';
import Home from './pages/Home/Home';
import AllApps from './pages/AllApps/AllApps';
import appsData from '../public/appsData.json'
import AppDetails from './pages/AppDetails/AppDetails';
import MyInstallation from './pages/MyInstallation/MyInstallation';
import ErrorPage from './pages/ErrorPage/ErrorPage';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    errorElement : <ErrorPage></ErrorPage>,
    children : [
      {
        path: "/",
        element: <Home></Home>
      },{
        path: "/apps", 
        element: <AllApps />,
        loader: () => appsData
      },
      { path: "/app/:id", element: <AppDetails />, loader: () => appsData },
      { path: "/installation", element: <MyInstallation /> },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />
  </StrictMode>,
)
