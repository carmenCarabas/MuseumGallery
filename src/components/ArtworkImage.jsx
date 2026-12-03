import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import ImageNotSupportedOutlinedIcon from '@mui/icons-material/ImageNotSupportedOutlined'
import { getImageUrl } from '../api/artic'

// the painting is shown inside a simple 19th-century style frame:
// wooden border, thin gold line and a cream mat around the image
function ArtworkImage({ imageId, alt, height = 220 }) {
  const [failed, setFailed] = useState(false)
  const src = getImageUrl(imageId)
  const showImage = src && !failed

  return (
    <Box
      sx={{
        border: '10px solid #6b4a2f',
        boxShadow: 'inset 0 0 0 2px #b08d57, 0 6px 14px rgba(51, 38, 29, 0.25)',
        bgcolor: '#efe5d0',
        p: 1.5,
      }}
    >
      <Box
        sx={{
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {showImage ? (
          <Box
            component="img"
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
          />
        ) : (
          <Box
            role="img"
            aria-label="Imagine indisponibilă"
            sx={{ textAlign: 'center', color: 'text.secondary' }}
          >
            <ImageNotSupportedOutlinedIcon sx={{ fontSize: 40 }} />
            <Typography variant="body2">Imagine indisponibilă</Typography>
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default ArtworkImage