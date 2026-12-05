import { useCallback } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import ArtworkImage from '../components/ArtworkImage'
import AddToCollection from '../components/AddToCollection'
import { useFetch } from '../hooks/useFetch'
import { getArtwork } from '../api/artic'

function ArtworkPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const fetchArtwork = useCallback(() => getArtwork(id), [id])
  const { data: artwork, loading, error, retry } = useFetch(fetchArtwork)

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress aria-label="Se încarcă opera" />
      </Box>
    )
  }

  // the API answers 404 when there is no artwork with this id
  if (error?.status === 404) {
    return (
      <>
        <Typography variant="h1" gutterBottom>
          Această operă nu există
        </Typography>
        <Typography sx={{ mb: 2 }}>
          Nu am găsit nicio operă cu numărul {id} în colecția muzeului.
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Înapoi la căutare
        </Button>
      </>
    )
  }

  if (error) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={retry}>
            Încearcă din nou
          </Button>
        }
      >
        Nu am putut încărca opera. Verifică conexiunea la internet.
      </Alert>
    )
  }

  if (!artwork) return null

  const title = artwork.title || 'Fără titlu'
  // the short copy that is saved in a collection
  const savedArtwork = {
    id: artwork.id,
    title: artwork.title,
    artist: artwork.artist,
    date: artwork.date,
    imageId: artwork.imageId,
    altText: artwork.altText,
    preview: artwork.preview,
  }
  return (
    <>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Înapoi
      </Button>

      <Grid container spacing={5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <ArtworkImage
            imageId={artwork.imageId}
            preview={artwork.preview}
            alt={artwork.altText || title}
            height={420}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          {artwork.isPublicDomain && (
            <Chip
              label="Domeniu public"
              size="small"
              color="primary"
              variant="outlined"
              sx={{ mb: 2 }}
            />
          )}
          <Typography variant="h1" gutterBottom>
            {title}
          </Typography>
          {/* artist_display can have two lines: the name and the details */}
          <Typography variant="h6" component="p" sx={{ whiteSpace: 'pre-line', mb: 3 }}>
            {artwork.artist || 'Artist necunoscut'}
          </Typography>

          <Box
            component="dl"
            sx={{
              display: 'grid',
              gridTemplateColumns: 'max-content 1fr',
              columnGap: 3,
              rowGap: 1,
              m: 0,
              mb: 4,
              '& dt': { color: 'text.secondary' },
              '& dd': { m: 0 },
            }}
          >
            <dt>Dată</dt>
            <dd>{artwork.date || 'Dată necunoscută'}</dd>
            <dt>Tehnică</dt>
            <dd>{artwork.medium || 'Necunoscută'}</dd>
            <dt>Dimensiuni</dt>
            <dd>{artwork.dimensions || 'Necunoscute'}</dd>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
            <AddToCollection artwork={savedArtwork} />
            <Button
              variant="outlined"
              size="large"
              endIcon={<OpenInNewIcon />}
              href={`https://www.artic.edu/artworks/${artwork.id}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Vezi imaginea la muzeu
            </Button>
          </Stack>

          {artwork.description && (
            <>
              <Typography variant="h2" gutterBottom>
                Despre operă
              </Typography>
              <Typography sx={{ lineHeight: 1.8 }}>{artwork.description}</Typography>
            </>
          )}
        </Grid>
      </Grid>
    </>
  )
}

export default ArtworkPage