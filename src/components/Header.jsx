import { Box, Typography } from '@mui/material';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import { palette } from '../theme';

export default function Header() {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: { xs: 3, sm: 4 },
        animation: 'slideDown 0.6s ease-out forwards',
      }}
    >
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1.5,
          mb: 1,
        }}
      >
        <LocalCafeIcon
          sx={{
            fontSize: { xs: 36, sm: 44 },
            color: palette.crema,
            filter: `drop-shadow(0 0 12px rgba(212, 165, 116, 0.35))`,
          }}
        />
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2.2rem', sm: '3rem' },
            background: `linear-gradient(135deg, ${palette.cream} 0%, ${palette.crema} 40%, ${palette.amber} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em',
          }}
        >
          Barista
        </Typography>
      </Box>
      <Typography
        variant="body2"
        sx={{
          fontSize: { xs: '0.85rem', sm: '0.95rem' },
          color: 'rgba(212, 165, 116, 0.5)',
          fontWeight: 400,
          letterSpacing: '0.04em',
        }}
      >
        Your AI-Powered Coffee Companion
      </Typography>
    </Box>
  );
}
