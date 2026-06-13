import { useState } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Alert,
  Collapse,
  IconButton,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { alpha } from '@mui/material/styles';
import { palette } from './theme';
import Header from './components/Header';
import BeanInput from './components/BeanInput';
import BrewControls from './components/BrewControls';
import BrewButton from './components/BrewButton';
import RecipeCard from './components/RecipeCard';
import { generateRecipe } from './services/geminiService';

export default function App() {
  // Bean state
  const [beanText, setBeanText] = useState('');
  const [beanImage, setBeanImage] = useState(null);

  // Control state
  const [method, setMethod] = useState('v60_percolation');
  const [extraction, setExtraction] = useState('hot');
  const [grinder, setGrinder] = useState('timemore_c3s');
  const [cups, setCups] = useState(1);

  // Output state
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const hasBeanInfo = beanText.trim().length > 0 || beanImage !== null;

  const handleBrew = async (altRequested = false) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await generateRecipe({
        beanText,
        beanImage,
        method,
        extraction,
        grinder,
        cups,
        altRequested,
      });
      setRecipe(result);
    } catch (err) {
      console.error('Brew error:', err);
      setError(
        err.message || 'Something went wrong while crafting your recipe. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        pb: 6,
        position: 'relative',
      }}
    >
      {/* Ambient background orbs */}
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-20%',
            right: '-15%',
            width: '50vw',
            height: '50vw',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha('#6B3A2A', 0.08)} 0%, transparent 70%)`,
            animation: 'spin-slow 120s linear infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '-10%',
            left: '-10%',
            width: '40vw',
            height: '40vw',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(palette.crema, 0.04)} 0%, transparent 70%)`,
            animation: 'spin-slow 90s linear infinite reverse',
          },
        }}
      />

      <Container
        maxWidth="sm"
        sx={{
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Header />

        {/* Main Control Card */}
        <Card
          className="slide-up"
          sx={{
            mb: 2,
            overflow: 'visible',
          }}
        >
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            {/* Section: Bean Details */}
            <Box sx={{ mb: 2.5 }}>
              <Typography
                variant="h6"
                sx={{
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: palette.cream,
                  mb: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                🫘 Your Beans
              </Typography>
              <BeanInput
                beanText={beanText}
                setBeanText={setBeanText}
                beanImage={beanImage}
                setBeanImage={setBeanImage}
              />
            </Box>

            <Divider
              sx={{
                borderColor: alpha(palette.crema, 0.08),
                my: 2.5,
              }}
            />

            {/* Section: Brew Controls */}
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: palette.cream,
                  mb: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                ⚙️ Brew Settings
              </Typography>
              <BrewControls
                method={method}
                setMethod={setMethod}
                extraction={extraction}
                setExtraction={setExtraction}
                grinder={grinder}
                setGrinder={setGrinder}
                cups={cups}
                setCups={setCups}
              />
            </Box>

            {/* Error Alert */}
            <Collapse in={!!error}>
              <Alert
                severity="error"
                action={
                  <IconButton
                    size="small"
                    onClick={() => setError(null)}
                  >
                    <CloseIcon fontSize="inherit" />
                  </IconButton>
                }
                sx={{
                  mb: 2,
                  borderRadius: 2,
                  backgroundColor: alpha('#E57373', 0.08),
                  color: '#E57373',
                  border: `1px solid ${alpha('#E57373', 0.2)}`,
                  '& .MuiAlert-icon': { color: '#E57373' },
                }}
              >
                {error}
              </Alert>
            </Collapse>

            {/* Brew Button */}
            <BrewButton
              onBrew={() => handleBrew(false)}
              onAlternative={() => handleBrew(true)}
              isLoading={isLoading}
              hasRecipe={!!recipe}
              disabled={!hasBeanInfo && !isLoading}
            />
          </CardContent>
        </Card>

        {/* Recipe Output */}
        <RecipeCard recipe={recipe} />

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 4, pb: 2 }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: '0.7rem',
              color: alpha(palette.cream, 0.2),
              letterSpacing: '0.04em',
            }}
          >
            Powered by Gemini AI · Recipes are suggestions — adjust to taste
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
