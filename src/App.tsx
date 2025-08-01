import React from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import PolicyDetails from './components/PolicyDetails';

const theme = createTheme({
  palette: {
    primary: {
      main: '#e31837',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PolicyDetails />
    </ThemeProvider>
  );
}

export default App;
