import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  colorSchemes: { dark: true },
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  spacing: 8,
})

export default theme
