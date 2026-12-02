import { createTheme } from '@mui/material/styles'

const display = 'Georgia, "Times New Roman", serif'

const theme = createTheme({
  palette: {
    primary: { main: '#2e5339' },
    secondary: { main: '#6b4a2f' },
    gold: { main: '#b08d57', light: '#d4b77f' },
    background: { default: '#f4ecdc', paper: '#fbf6ea' },
    text: { primary: '#33261d', secondary: '#6b5847' },
    divider: '#dccfb6',
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h1: { fontFamily: display, fontSize: '2.75rem', fontWeight: 700 },
    h2: { fontFamily: display, fontSize: '1.9rem', fontWeight: 700 },
    h3: { fontFamily: display, fontWeight: 700 },
    h4: { fontFamily: display, fontWeight: 700 },
    h5: { fontFamily: display, fontWeight: 700 },
    h6: { fontFamily: display, fontWeight: 700 },
    overline: { letterSpacing: '0.2em', fontWeight: 500 },
    button: { textTransform: 'none', letterSpacing: '0.02em' },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: '#24382b',
          color: '#f4ecdc',
          borderBottom: '3px double #b08d57',
        },
      },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
    },
  },
})

export default theme