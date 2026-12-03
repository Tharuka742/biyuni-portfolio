import { lazy, Suspense } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, MotionConfig, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Route, Routes, useLocation } from 'react-router'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))

export function App() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <AnimatePresence initial={false} mode="wait">
          <m.main key={location.pathname} id="main-content" tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}>
            <Suspense fallback={<div className="shell route-loading" role="status">Loading case study…<div className="skeleton" /></div>}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </m.main>
        </AnimatePresence>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
