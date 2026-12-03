import { Link } from 'react-router'
import { Box, Card, CardActionArea, Typography } from '@mui/material'
import ArtworkImage from './ArtworkImage'

const clampTwoLines = {
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
}

function ArtworkCard({ artwork }) {
  const title = artwork.title || 'Fără titlu'
  // artist_display looks like "Alma Thomas\nAmerican, 1891–1978", we keep the name
  const artist = artwork.artist.split('\n')[0] || 'Artist necunoscut'
  const date = artwork.date || 'Dată necunoscută'

  return (
    <Card sx={{ height: '100%' }}>
      <CardActionArea
        component={Link}
        to={`/artworks/${artwork.id}`}
        sx={{ height: '100%', p: 2.5 }}
      >
     <ArtworkImage
          imageId={artwork.imageId}
          preview={artwork.preview}
          alt={artwork.altText || title}
        />
        {/* small label under the painting, like on a museum wall */}
        <Box
          sx={{
            mt: 2.5,
            mx: 'auto',
            px: 1.5,
            py: 1,
            maxWidth: '90%',
            textAlign: 'center',
            bgcolor: 'background.default',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography
            variant="subtitle1"
            component="h3"
            sx={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', ...clampTwoLines }}
          >
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {artist}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {date}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  )
}

export default ArtworkCard