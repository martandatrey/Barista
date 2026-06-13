import { Box, Button, Typography } from '@mui/material';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import { alpha } from '@mui/material/styles';
import { palette } from '../theme';

function BrewingAnimation() {
  return (
    <Box className="brew-loading">
      <Box className="cup">
        <Box className="steam-container">
          <Box className="steam-line" />
          <Box className="steam-line" />
          <Box className="steam-line" />
        </Box>
        <Box className="liquid" />
      </Box>
      <Typography
        variant="body2"
        sx={{
          color: alpha(palette.crema, 0.6),
          fontSize: '0.85rem',
          fontWeight: 500,
          letterSpacing: '0.02em',
        }}
      >
        Crafting your perfect brew...
      </Typography>
    </Box>
  );
}

export default function BrewButton({
  onBrew,
  onAlternative,
  isLoading,
  hasRecipe,
  disabled,
}) {
  if (isLoading) {
    return <BrewingAnimation />;
  }

  return (
    <Box
      className="slide-up"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        alignItems: 'center',
        animationDelay: '0.35s',
        animationFillMode: 'backwards',
      }}
    >
      <Button
        variant="contained"
        color="primary"
        onClick={onBrew}
        disabled={disabled}
        fullWidth
        startIcon={<LocalCafeIcon />}
        sx={{
          py: 1.6,
          fontSize: '1rem',
          borderRadius: 3,
        }}
      >
        {hasRecipe ? 'Brew Again' : 'Brew My Recipe ☕'}
      </Button>

      {hasRecipe && (
        <Button
          variant="outlined"
          color="primary"
          onClick={onAlternative}
          fullWidth
          startIcon={
            <AutorenewIcon
              sx={{
                transition: 'transform 0.4s',
                '.MuiButton-root:hover &': { transform: 'rotate(180deg)' },
              }}
            />
          }
          sx={{
            py: 1.2,
            fontSize: '0.9rem',
            borderRadius: 3,
            animation: 'fadeIn 0.4s ease-out',
          }}
        >
          Next Best Recipe
        </Button>
      )}
    </Box>
  );
}
