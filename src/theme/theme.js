import { createTheme } from '@mui/material/styles';

const baseTheme = {
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#424242' },
    success: { main: '#2e7d32' },
    warning: { main: '#ed6c02' },
    error: { main: '#d32f2f' },
    background: { default: '#f5f5f5', paper: '#ffffff' },
  },
  shape: { borderRadius: 8 },
  spacing: 8,
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
    MuiCard: { styleOverrides: { root: { boxShadow: '0 2px 8px rgba(0,0,0,0.08)' } } },
  },
};

export const lightTheme = (lang) => createTheme({ ...baseTheme, direction: lang === 'ar' ? 'rtl' : 'ltr' });

export const darkTheme = (lang) => createTheme({
  ...baseTheme,
  direction: lang === 'ar' ? 'rtl' : 'ltr',
  palette: {
    ...baseTheme.palette,
    mode: 'dark',
    background: { default: '#121212', paper: '#1e1e1e' },
  },
});

export const getTheme = (mode, lang = 'en') => (mode === 'dark' ? darkTheme(lang) : lightTheme(lang));

export const getDirection = (lang) => (lang === 'ar' ? 'rtl' : 'ltr');
