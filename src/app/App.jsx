import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './router'

export function createAppRouter() {
  return createBrowserRouter(routes)
}

// Pages are lazy routes, so the router has to load the current page's chunk before the first
// render. Waiting for that keeps the prerendered HTML on screen until React can replace it with
// the same content, instead of flashing an empty page in between.
export function waitForRouter(router) {
  if (router.state.initialized) return Promise.resolve()
  return new Promise((resolve) => {
    const unsubscribe = router.subscribe((state) => {
      if (state.initialized) {
        unsubscribe()
        resolve()
      }
    })
  })
}

export function App({ router }) {
  return <RouterProvider router={router} />
}
