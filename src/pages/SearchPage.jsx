import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  Pagination,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import GridViewIcon from '@mui/icons-material/GridView'
import ViewListIcon from '@mui/icons-material/ViewList'
import SearchForm from '../components/SearchForm'
import ArtworkCard from '../components/ArtworkCard'
import { useFetch } from '../hooks/useFetch'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { searchArtworks } from '../api/artic'

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const page = Number(searchParams.get('page')) || 1


  const fetchArtworks = useCallback(() => searchArtworks(query, page), [query, page])
  const { data, loading, error, retry } = useFetch(query ? fetchArtworks : null)
  // 'grid' or 'list', remembered between visits
  const [viewMode, setViewMode] = useLocalStorage('museum-view-mode', 'grid')

  const handleSearch = (text) => {
    setSearchParams({ q: text })
  }

  const handlePageChange = (e, value) => {
    setSearchParams({ q: query, page: String(value) })
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Typography variant="overline" component="p" sx={{ color: 'gold.main' }}>
          Colecția permanentă
        </Typography>
        <Typography variant="h1" gutterBottom>
          Caută opere de artă
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 600 }}>
          Picturi, sculpturi și fotografii din colecția Art Institute of Chicago.
        </Typography>
        <Box sx={{ width: 80, height: 2, bgcolor: 'gold.main', my: 3 }} />
        <SearchForm key={query} initialQuery={query} onSearch={handleSearch} />
      </Box>

      {!query && (
        <Typography color="text.secondary">
          Scrie un cuvânt-cheie ca să începi turul prin galerie.
        </Typography>
      )}

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress aria-label="Se încarcă operele" />
        </Box>
      )}

      {error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={retry}>
              Încearcă din nou
            </Button>
          }
        >
          Nu am putut încărca operele. Verifică conexiunea la internet.
        </Alert>
      )}

      {data && data.artworks.length === 0 && (
        <Alert severity="info">Nu am găsit opere pentru „{query}”.</Alert>
      )}

      {data && data.artworks.length > 0 && (
        <>
          <Stack
            direction="row"
            spacing={2}
            sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Typography variant="h2">Rezultate pentru „{query}”</Typography>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              // value is null when the selected button is clicked again, so we keep the old one
              onChange={(e, value) => value && setViewMode(value)}
              aria-label="Mod de afișare"
              size="small"
            >
              <ToggleButton value="grid" aria-label="Grilă">
                <GridViewIcon />
              </ToggleButton>
              <ToggleButton value="list" aria-label="Listă">
                <ViewListIcon />
              </ToggleButton>
            </ToggleButtonGroup>
          </Stack>
          <Grid container spacing={3}>
            {data.artworks.map((artwork) => (
              <Grid
                key={artwork.id}
                size={viewMode === 'list' ? 12 : { xs: 12, sm: 6, md: 4, lg: 3 }}
              >
                <ArtworkCard artwork={artwork} variant={viewMode} />
              </Grid>
            ))}
          </Grid>
          {data.totalPages > 1 && (
            <Pagination
              count={data.totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
              sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}
            />
          )}
        </>
      )}
    </>
  )
}

export default SearchPage