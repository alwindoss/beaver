import React from 'react'
import ReactDOM from 'react-dom/client'
import './assets/main.css'
import { RouterProvider } from 'react-router'
import router from './router/router'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
