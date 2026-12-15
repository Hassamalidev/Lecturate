import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'

// Each page is its own chunk, loaded when first visited.
const Guide = lazy(() => import('./pages/Guide'))
const Topics = lazy(() => import('./pages/Topics'))
const TopicDetail = lazy(() => import('./pages/TopicDetail'))
const Themes = lazy(() => import('./pages/Themes'))
const ThemeDetail = lazy(() => import('./pages/ThemeDetail'))
const Practice = lazy(() => import('./pages/Practice'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="guide" element={<Guide />} />
        <Route path="topics" element={<Topics />} />
        <Route path="topics/:id" element={<TopicDetail />} />
        <Route path="themes" element={<Themes />} />
        <Route path="themes/:id" element={<ThemeDetail />} />
        <Route path="practice" element={<Practice />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
