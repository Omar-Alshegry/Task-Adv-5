import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import BlogPages from './pages/BlogPages.tsx'
import Root from './pages/Root.tsx'
import About from './pages/About.tsx'
import NewsLetter from './pages/NewsLetter.tsx'
import Projects from './pages/Projects.tsx'
import { Provider } from 'react-redux'
import store from './redux/store/index.ts'
import BlogPage from './pages/BlogPage.tsx'

const routes = createBrowserRouter ([
  {
    path : "/",
    element : <Root />,
    children : [
      {
        path : "",
        element : <BlogPages />
      },
      {
        path : "about",
        element : <About />
      },
      {
        path : "newsletter",
        element : <NewsLetter />
      },
      {
        path : "projects",
        element : <Projects />
      },
      {
        path : "blog/:id",
        element : <BlogPage />
      },
    ]
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={routes} />
    </Provider>
  </StrictMode>,
)
