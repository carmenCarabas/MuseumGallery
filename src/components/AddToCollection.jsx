import { useState } from 'react'
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  List,
  ListItem,
  ListItemText,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import BookmarkAddOutlinedIcon from '@mui/icons-material/BookmarkAddOutlined'
import CheckIcon from '@mui/icons-material/Check'
import { useCollections } from '../hooks/useCollections'

// artwork is the short copy that is saved: id, title, artist, imageId, altText, preview
function AddToCollection({ artwork }) {
  const { collections, dispatch } = useCollections()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const isInCollection = (collection) => collection.artworks.some((item) => item.id === artwork.id)

  const handleClose = () => {
    setOpen(false)
    setName('')
    setError('')
  }

  const handleAdd = (collection) => {
    dispatch({ type: 'ADD_ARTWORK', collectionId: collection.id, artwork })
    setMessage(`Opera a fost adăugată în „${collection.name}”.`)
  }

  const handleCreate = (e) => {
    e.preventDefault()
    const text = name.trim()

    if (!text) {
      setError('Scrie un nume pentru colecție.')
      return
    }
    if (text.length > 40) {
      setError('Numele poate avea cel mult 40 de caractere.')
      return
    }
    if (collections.some((collection) => collection.name.toLowerCase() === text.toLowerCase())) {
      setError('Există deja o colecție cu acest nume.')
      return
    }

    const id = String(Date.now())
    dispatch({ type: 'CREATE_COLLECTION', id, name: text })
    dispatch({ type: 'ADD_ARTWORK', collectionId: id, artwork })
    setMessage(`Am creat colecția „${text}” și am adăugat opera.`)
    setName('')
  }

  return (
    <>
      <Button
        variant="contained"
        size="large"
        startIcon={<BookmarkAddOutlinedIcon />}
        onClick={() => setOpen(true)}
      >
        Adaugă în colecție
      </Button>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
        <DialogTitle>Adaugă în colecție</DialogTitle>
        <DialogContent>
          {collections.length === 0 ? (
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Nu ai încă nicio colecție. Creează prima colecție mai jos.
            </Typography>
          ) : (
            <List dense sx={{ mb: 1 }}>
              {collections.map((collection) => {
                const added = isInCollection(collection)

                return (
                  <ListItem
                    key={collection.id}
                    disableGutters
                    secondaryAction={
                      added ? (
                        <Stack
                          direction="row"
                          spacing={0.5}
                          sx={{ color: 'primary.main', alignItems: 'center' }}
                        >
                          <CheckIcon fontSize="small" />
                          <Typography variant="body2">Adăugată</Typography>
                        </Stack>
                      ) : (
                        <Button size="small" onClick={() => handleAdd(collection)}>
                          Adaugă
                        </Button>
                      )
                    }
                  >
                    <ListItemText
                      primary={collection.name}
                      secondary={
                        collection.artworks.length === 1
                          ? '1 operă'
                          : `${collection.artworks.length} opere`
                      }
                    />
                  </ListItem>
                )
              })}
            </List>
          )}

          <Divider sx={{ mb: 2 }} />

          <Stack component="form" noValidate onSubmit={handleCreate} spacing={1.5}>
            <TextField
              label="Colecție nouă"
              placeholder="de exemplu: Favorite"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
              error={Boolean(error)}
              helperText={error || 'Opera va fi adăugată direct în colecția nouă.'}
              fullWidth
            />
            <Button type="submit" variant="outlined">
              Creează și adaugă
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Închide</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(message)}
        autoHideDuration={3000}
        onClose={() => setMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setMessage('')}>
          {message}
        </Alert>
      </Snackbar>
    </>
  )
}

export default AddToCollection