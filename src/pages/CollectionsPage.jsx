import { useState } from 'react'
import { Link } from 'react-router'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import RemoveCircleOutlinedIcon from '@mui/icons-material/RemoveCircleOutlined'
import ArtworkCard from '../components/ArtworkCard'
import { useCollections } from '../hooks/useCollections'

function CollectionsPage() {
  const { collections, dispatch } = useCollections()
  // the collection waiting for the user to confirm the delete
  const [collectionToDelete, setCollectionToDelete] = useState(null)

  const handleDelete = () => {
    dispatch({ type: 'DELETE_COLLECTION', collectionId: collectionToDelete.id })
    setCollectionToDelete(null)
  }

  return (
    <>
      <Typography variant="overline" component="p" sx={{ color: 'gold.main' }}>
        Galeria ta
      </Typography>
      <Typography variant="h1" gutterBottom>
        Colecțiile mele
      </Typography>
      <Box sx={{ width: 80, height: 2, bgcolor: 'gold.main', mt: 2, mb: 4 }} />

      {collections.length === 0 && (
        <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h2" gutterBottom>
            Încă nu ai nicio colecție
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Caută o operă, deschide-o și apasă „Adaugă în colecție”.
          </Typography>
          <Button component={Link} to="/" variant="contained">
            Caută opere
          </Button>
        </Paper>
      )}

      {collections.map((collection, index) => (
        <Box
          component="section"
          key={collection.id}
          aria-labelledby={`collection-${collection.id}`}
          sx={{ mb: 5 }}
        >
          {index > 0 && <Divider sx={{ mb: 5 }} />}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ mb: 3, justifyContent: 'space-between', alignItems: { sm: 'center' } }}
          >
            <Box>
              <Typography variant="h2" id={`collection-${collection.id}`}>
                {collection.name}
              </Typography>
              <Typography color="text.secondary">
                {collection.artworks.length === 1
                  ? '1 operă'
                  : `${collection.artworks.length} opere`}
              </Typography>
            </Box>
            <Button
              color="error"
              startIcon={<DeleteOutlinedIcon />}
              onClick={() => setCollectionToDelete(collection)}
            >
              Șterge colecția
            </Button>
          </Stack>

          {collection.artworks.length === 0 ? (
            <Typography color="text.secondary">
              Colecția e goală. Adaugă opere din pagina fiecărei opere.
            </Typography>
          ) : (
            <Grid container spacing={3}>
              {collection.artworks.map((artwork) => (
                <Grid key={artwork.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                  <ArtworkCard
                    artwork={artwork}
                    actions={
                      <Button
                        size="small"
                        startIcon={<RemoveCircleOutlinedIcon />}
                        aria-label={`Scoate „${artwork.title || 'Fără titlu'}” din colecție`}
                        onClick={() =>
                          dispatch({
                            type: 'REMOVE_ARTWORK',
                            collectionId: collection.id,
                            artworkId: artwork.id,
                          })
                        }
                      >
                        Scoate din colecție
                      </Button>
                    }
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      ))}

      <Dialog open={Boolean(collectionToDelete)} onClose={() => setCollectionToDelete(null)}>
        <DialogTitle>Ștergi colecția?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Colecția „{collectionToDelete?.name}” și lista ei de opere vor fi șterse. Operele
            rămân în galeria muzeului.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCollectionToDelete(null)}>Renunță</Button>
          <Button color="error" variant="contained" onClick={handleDelete}>
            Șterge
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default CollectionsPage