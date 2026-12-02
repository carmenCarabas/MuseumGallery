import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import SearchPage from './pages/SearchPage'
import ArtworkPage from './pages/ArtworkPage'
import CollectionsPage from './pages/CollectionsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<SearchPage />} />
          <Route path="artworks/:id" element={<ArtworkPage />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App