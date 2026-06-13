import { useState, useRef } from 'react';
import {
  Box,
  TextField,
  Typography,
  IconButton,
  Chip,
} from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircle';
import { alpha } from '@mui/material/styles';
import { palette } from '../theme';

export default function BeanInput({ beanText, setBeanText, beanImage, setBeanImage }) {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result.split(',')[1];
      setBeanImage({
        base64,
        mimeType: file.type,
        name: file.name,
        preview: e.target.result,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const removeImage = () => {
    setBeanImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <Box className="slide-up" sx={{ animationDelay: '0.1s', animationFillMode: 'backwards' }}>
      {/* Text Input */}
      <TextField
        fullWidth
        multiline
        minRows={2}
        maxRows={4}
        placeholder="Describe your coffee beans... (e.g., Ethiopian Yirgacheffe, Natural Process, Light Roast, Roasted June 1st)"
        value={beanText}
        onChange={(e) => setBeanText(e.target.value)}
        sx={{ mb: 2 }}
        slotProps={{
          input: {
            sx: {
              fontSize: '0.9rem',
              lineHeight: 1.6,
            },
          },
        }}
      />

      {/* Image Upload Zone */}
      <Box
        className={`upload-zone ${beanImage ? 'has-image' : ''} ${dragOver ? 'drag-over' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !beanImage && fileInputRef.current?.click()}
        sx={{
          position: 'relative',
          minHeight: beanImage ? 'auto' : 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => handleFileSelect(e.target.files[0])}
        />

        {beanImage ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
            <Box
              component="img"
              src={beanImage.preview}
              alt="Bean bag"
              sx={{
                width: 64,
                height: 64,
                borderRadius: 2,
                objectFit: 'cover',
                border: `1px solid ${alpha(palette.crema, 0.2)}`,
              }}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Chip
                icon={<CheckCircleOutlineIcon sx={{ fontSize: 16 }} />}
                label="Image loaded"
                size="small"
                sx={{
                  backgroundColor: alpha('#4CAF50', 0.12),
                  color: '#81C784',
                  fontSize: '0.75rem',
                  mb: 0.5,
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  fontSize: '0.8rem',
                  color: alpha(palette.cream, 0.5),
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {beanImage.name}
              </Typography>
            </Box>
            <IconButton
              onClick={(e) => { e.stopPropagation(); removeImage(); }}
              size="small"
              sx={{
                color: alpha(palette.cream, 0.4),
                '&:hover': { color: palette.cream },
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        ) : (
          <>
            <CloudUploadOutlinedIcon
              sx={{
                fontSize: 28,
                color: alpha(palette.crema, 0.35),
                transition: 'color 0.2s',
                ...(dragOver && { color: palette.crema }),
              }}
            />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <ImageOutlinedIcon sx={{ fontSize: 14, color: alpha(palette.crema, 0.3) }} />
              <Typography
                variant="body2"
                sx={{
                  fontSize: '0.8rem',
                  color: alpha(palette.cream, 0.4),
                }}
              >
                Drop a bean bag photo or{' '}
                <Box
                  component="span"
                  sx={{
                    color: palette.crema,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    textDecorationColor: alpha(palette.crema, 0.3),
                    '&:hover': { textDecorationColor: palette.crema },
                  }}
                >
                  browse
                </Box>
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                fontSize: '0.7rem',
                color: alpha(palette.cream, 0.25),
              }}
            >
              AI will extract roast level, process & roast date
            </Typography>
          </>
        )}
      </Box>
    </Box>
  );
}
