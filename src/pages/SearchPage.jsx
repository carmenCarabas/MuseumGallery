import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  Pagination,
  Typography,
} from '@mui/material'
import SearchForm from '../components/SearchForm'
import ArtworkCard from '../components/ArtworkCard'
import { useFetch } from '../hooks/useFetch'
import { searchArtworks } from '../api/artic'

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const page = Number(searchParams.get('page')) || 1

  // useCallback keeps the same function until query or page change,
  // so useFetch only makes a new request when the search really changes
  const fetchArtworks = useCallback(() => searchArtworks(query, page), [query, page])
  const { data, loading, error, retry } = useFetch(query ? fetchArtworks : null)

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
          <Typography variant="h2" gutterBottom>
            Rezultate pentru „{query}”
          </Typography>
          <Grid container spacing={3}>
            {data.artworks.map((artwork) => (
              <Grid key={artwork.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ArtworkCard artwork={artwork} />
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