import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import ImageNotSupportedOutlinedIcon from '@mui/icons-material/ImageNotSupportedOutlined'
import { getImageUrl } from '../api/artic'


function ArtworkImage({ imageId, preview, alt, height = 220 }) {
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
          position: 'relative',
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {showImage && (
          <Box
            component="img"
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
          />
        )}

        {/* the full image could not be loaded: we show the blurred preview from the API */}
        {!showImage && preview && (
          <>
            <Box
              role="img"
              aria-label={`${alt} (previzualizare)`}
              sx={{
                position: 'absolute',
                inset: -20,
                backgroundImage: `url(${preview})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'blur(14px)',
              }}
            />
            {/* the label is hidden on the small frames from the list view */}
            {height >= 150 && (
              <Typography
                variant="caption"
                sx={{
                  position: 'relative',
                  px: 1.5,
                  py: 0.5,
                  bgcolor: 'rgba(251, 246, 234, 0.85)',
                  color: 'text.primary',
                }}
              >
                Previzualizare
              </Typography>
            )}
          </>
        )}

        {/* no image at all */}
        {!showImage && !preview && (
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