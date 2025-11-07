import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import MainPage from './pages/main/MainPage'
import RegisterPage from './pages/register/RegisterPage'
import PearsonsPage from './pages/persons/PersonsPage'
import TicketScreen from './pages/ticket/TicketPage'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    index: true
  },
  {
    path:"/index",
    element: <MainPage />,
    children: [
      {
        path: "/index/participantes",
        element:<PearsonsPage />
      },
      {
        path: "/index/registro",
        element: <RegisterPage />
      },
      {
        path: "/index/gafete/:id",
        element: <TicketScreen />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
