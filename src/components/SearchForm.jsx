import { useState } from 'react'
import { Button, Stack, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

function SearchForm({ initialQuery, onSearch }) {
  const [query, setQuery] = useState(initialQuery)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setQuery(e.target.value)
    if (error) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = query.trim()

    if (text.length < 2) {
      setError('Scrie cel puțin 2 caractere.')
      return
    }

    onSearch(text)
  }

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit}
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ alignItems: { sm: 'flex-start' } }}
    >
      <TextField
        label="Cuvânt-cheie"
        placeholder="de exemplu: cat, landscape, Monet"
        value={query}
        onChange={handleChange}
        error={Boolean(error)}
        helperText={error || ' '}
        fullWidth
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        startIcon={<SearchIcon />}
        sx={{ height: 56, px: 4 }}
      >
        Caută
      </Button>
    </Stack>
  )
}

export default SearchForm