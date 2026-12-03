import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import CollectionsProvider from './context/CollectionsProvider'
import SearchPage from './pages/SearchPage'
import ArtworkPage from './pages/ArtworkPage'
import CollectionsPage from './pages/CollectionsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <CollectionsProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<SearchPage />} />
            <Route path="artworks/:id" element={<ArtworkPage />} />
            <Route path="collections" element={<CollectionsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </CollectionsProvider>
    </BrowserRouter>
  )
}

export default App