import { createTheme, alpha } from '@mui/material/styles';

const palette = {
  espresso: '#0D0B0E',
  darkRoast: '#1A1520',
  mediumRoast: '#2A2235',
  crema: '#D4A574',
  amber: '#C8956C',
  cream: '#F5E6D3',
  latte: '#E8D5C0',
  steam: 'rgba(212, 165, 116, 0.08)',
  foam: 'rgba(245, 230, 211, 0.92)',
};

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: palette.crema,
      light: palette.cream,
      dark: palette.amber,
      contrastText: palette.espresso,
    },
    secondary: {
      main: '#8B6F5C',
      light: '#A68B7B',
      dark: '#6B5244',
    },
    background: {
      default: palette.espresso,
      paper: palette.darkRoast,
    },
    text: {
      primary: palette.cream,
      secondary: palette.latte,
    },
    error: {
      main: '#E57373',
    },
    divider: alpha(palette.crema, 0.12),
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily: '"Outfit", "Inter", sans-serif',
      fontWeight: 700,
    },
    h2: {
      fontFamily: '"Outfit", "Inter", sans-serif',
      fontWeight: 600,
    },
    h3: {
      fontFamily: '"Outfit", "Inter", sans-serif',
      fontWeight: 600,
    },
    h4: {
      fontFamily: '"Outfit", "Inter", sans-serif',
      fontWeight: 600,
    },
    h5: {
      fontFamily: '"Outfit", "Inter", sans-serif',
      fontWeight: 500,
    },
    h6: {
      fontFamily: '"Outfit", "Inter", sans-serif',
      fontWeight: 500,
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.02em',
      textTransform: 'none',
    },
    body2: {
      color: palette.latte,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, ${alpha(palette.crema, 0.04)} 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, ${alpha('#6B3A2A', 0.06)} 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, ${alpha(palette.amber, 0.03)} 0%, transparent 40%)
          `,
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: `linear-gradient(135deg, ${alpha(palette.darkRoast, 0.95)}, ${alpha(palette.mediumRoast, 0.85)})`,
          backdropFilter: 'blur(20px)',
          border: `1px solid ${alpha(palette.crema, 0.08)}`,
          boxShadow: `0 8px 32px ${alpha('#000', 0.3)}, inset 0 1px 0 ${alpha(palette.crema, 0.05)}`,
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          color: alpha(palette.cream, 0.6),
          borderColor: alpha(palette.crema, 0.15),
          borderRadius: '12px !important',
          padding: '8px 16px',
          fontSize: '0.8rem',
          fontWeight: 500,
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            backgroundColor: alpha(palette.crema, 0.08),
            borderColor: alpha(palette.crema, 0.25),
          },
          '&.Mui-selected': {
            backgroundColor: alpha(palette.crema, 0.15),
            color: palette.crema,
            borderColor: alpha(palette.crema, 0.35),
            boxShadow: `0 0 20px ${alpha(palette.crema, 0.12)}, inset 0 1px 0 ${alpha(palette.crema, 0.1)}`,
            '&:hover': {
              backgroundColor: alpha(palette.crema, 0.2),
            },
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          gap: '6px',
          flexWrap: 'wrap',
          '& .MuiToggleButtonGroup-grouped': {
            border: `1px solid ${alpha(palette.crema, 0.15)}`,
            '&:not(:first-of-type)': {
              borderLeft: `1px solid ${alpha(palette.crema, 0.15)}`,
              marginLeft: 0,
            },
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          background: `linear-gradient(135deg, ${palette.crema} 0%, ${palette.amber} 100%)`,
          color: palette.espresso,
          fontWeight: 700,
          fontSize: '1rem',
          padding: '14px 32px',
          boxShadow: `0 4px 20px ${alpha(palette.crema, 0.3)}`,
          '&:hover': {
            background: `linear-gradient(135deg, ${palette.cream} 0%, ${palette.crema} 100%)`,
            boxShadow: `0 6px 28px ${alpha(palette.crema, 0.45)}`,
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
          '&.Mui-disabled': {
            background: alpha(palette.crema, 0.15),
            color: alpha(palette.cream, 0.35),
            boxShadow: 'none',
          },
        },
        outlinedPrimary: {
          borderColor: alpha(palette.crema, 0.3),
          color: palette.crema,
          '&:hover': {
            borderColor: palette.crema,
            backgroundColor: alpha(palette.crema, 0.08),
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            '& fieldset': {
              borderColor: alpha(palette.crema, 0.15),
            },
            '&:hover fieldset': {
              borderColor: alpha(palette.crema, 0.3),
            },
            '&.Mui-focused fieldset': {
              borderColor: palette.crema,
              borderWidth: 1,
            },
          },
          '& .MuiInputLabel-root': {
            color: alpha(palette.cream, 0.5),
            '&.Mui-focused': {
              color: palette.crema,
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});

export default theme;
export { palette };
