import { lazy, Suspense } from 'react'
import { Page404 } from './pages/Page404.jsx'
import { SearchPage } from './pages/Search.jsx'

import { Router } from './Router.jsx'
import { Route } from './Route.jsx'

const lazyHomePage = lazy(() => import('./pages/Home.jsx'))
const lazyAboutPage = lazy(() => import('./pages/About.jsx'))

const routes = [
  {
    path: '/:lang/about',
    Component: lazyAboutPage
  },
  {
    path: '/search/:query',
    Component: SearchPage
  }
]

function App() {
  return (
    <main>
      <Suspense fallback={null}>
        <Router routes={routes} defaultComponent={Page404} >
          <Route path='/' Component={lazyHomePage}></Route>
          <Route path='/about' Component={lazyAboutPage}></Route>
        </Router>
      </Suspense>
    </main>
  )
}

export default App
