import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App, { ArticlePage, NotFound } from './App.jsx'
import {
  articleLoader,
  reactIndexLoader,
  rootLoader,
  sectionLoader,
} from './loaders'

const router = createBrowserRouter([
  {
    path: '/',
    loader: rootLoader,
  },
  {
    path: '/react',
    element: <App />,
    children: [
      {
        index: true,
        loader: reactIndexLoader,
      },
      {
        path: ':sectionId',
        loader: sectionLoader,
      },
      {
        path: ':sectionId/:topicId',
        element: <ArticlePage />,
        loader: articleLoader,
        errorElement: <NotFound />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
