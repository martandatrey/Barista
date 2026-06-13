import { Box, Card, CardContent, IconButton, Tooltip, Snackbar, Button } from '@mui/material';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import CheckIcon from '@mui/icons-material/Check';
import ReactMarkdown from 'react-markdown';
import { alpha } from '@mui/material/styles';
import { palette } from '../theme';
import { useState } from 'react';

export default function RecipeCard({ recipe }) {
  const [copied, setCopied] = useState(false);

  if (!recipe) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(recipe);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const textarea = document.createElement('textarea');
      textarea.value = recipe;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Box className="slide-up" sx={{ mt: 3 }}>
      <Card
        sx={{
          position: 'relative',
          overflow: 'visible',
          animation: 'pulse-glow 3s ease-in-out infinite',
        }}
      >
        {/* Copy button */}
        <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 1 }}>
          <Button
            onClick={handleCopy}
            variant="outlined"
            size="small"
            startIcon={copied ? <CheckIcon sx={{ color: '#81C784' }} /> : <ContentCopyOutlinedIcon />}
            sx={{
              color: copied ? '#81C784' : alpha(palette.crema, 0.8),
              borderColor: copied ? alpha('#81C784', 0.5) : alpha(palette.crema, 0.3),
              backgroundColor: alpha(palette.darkRoast, 0.8),
              backdropFilter: 'blur(8px)',
              fontSize: '0.75rem',
              textTransform: 'none',
              padding: '4px 12px',
              borderRadius: '20px',
              transition: 'all 0.2s ease',
              '&:hover': {
                color: palette.crema,
                borderColor: palette.crema,
                backgroundColor: alpha(palette.darkRoast, 0.95),
              },
            }}
          >
            {copied ? 'Copied!' : 'Copy Recipe'}
          </Button>
        </Box>

        <CardContent sx={{ p: { xs: 2.5, sm: 3 }, '&:last-child': { pb: { xs: 2.5, sm: 3 } } }}>
          <Box className="recipe-markdown">
            <ReactMarkdown>{recipe}</ReactMarkdown>
          </Box>
        </CardContent>
      </Card>

      <Snackbar
        open={copied}
        autoHideDuration={2000}
        onClose={() => setCopied(false)}
        message="Recipe copied to clipboard"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{
          '& .MuiSnackbarContent-root': {
            backgroundColor: alpha(palette.darkRoast, 0.95),
            color: palette.cream,
            border: `1px solid ${alpha(palette.crema, 0.15)}`,
            borderRadius: 2,
            fontSize: '0.85rem',
          },
        }}
      />
    </Box>
  );
}
