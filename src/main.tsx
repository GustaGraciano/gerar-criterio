import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import './index.css'
import App from './App.tsx'

const theme = createTheme({
  typography: {
    fontFamily: 'Rubik, sans-serif',
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* 👇 envolve aqui */}
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>,
)