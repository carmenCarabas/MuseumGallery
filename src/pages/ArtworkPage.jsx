import { useParams } from 'react-router'
import { Typography } from '@mui/material'

function ArtworkPage() {
  const { id } = useParams()

  return (
    <>
      <Typography variant="h1" gutterBottom>
        Opera {id}
      </Typography>
      <Typography>Aici vor apărea detaliile operei.</Typography>
    </>
  )
}

export default ArtworkPage