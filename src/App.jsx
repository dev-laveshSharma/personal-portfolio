import { HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AboutPage from './pages/AboutPage'
import CreatorCaseStudyPage from './pages/CreatorCaseStudyPage'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<AboutPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="projects/creator-operations" element={<CreatorCaseStudyPage />} />
          <Route path="*" element={<AboutPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
