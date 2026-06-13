import { Box, ToggleButtonGroup, ToggleButton, Typography } from '@mui/material';
import CoffeeMakerOutlinedIcon from '@mui/icons-material/CoffeeMakerOutlined';
import ThermostatOutlinedIcon from '@mui/icons-material/ThermostatOutlined';
import BlenderOutlinedIcon from '@mui/icons-material/BlenderOutlined';
import LocalCafeOutlinedIcon from '@mui/icons-material/LocalCafeOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import { alpha } from '@mui/material/styles';
import { palette } from '../theme';

const METHODS = [
  { value: 'v60_percolation', label: 'V60 (Percolation)' },
  { value: 'v60_immersion', label: 'V60 (Immersion)' },
  { value: 'aeropress', label: 'Aeropress' },
  { value: 'espresso', label: 'Espresso' },
  { value: 'flair_pro_3', label: 'Flair Pro 3' },
  { value: 'hibrew_h10a', label: 'Hibrew H10A' },
  { value: 'cold_brew', label: 'Cold Brew' },
  { value: 'suggest_best', label: 'Suggest Best', ai: true },
];

const EXTRACTIONS = [
  { value: 'hot', label: 'Hot' },
  { value: 'iced', label: 'Iced' },
  { value: 'suggest_best', label: 'Suggest Best', ai: true },
];

const GRINDERS = [
  { value: 'timemore_c3s', label: 'Timemore C3s' },
  { value: 'hibrew_g5', label: 'Hibrew G5' },
  { value: 'kingrinder_k6', label: 'Kingrinder K6' },
  { value: 'df54', label: 'DF54' },
  { value: 'suggest_best', label: 'Suggest Best', ai: true },
];

const CUPS = [
  { value: 1, label: '1 Cup' },
  { value: 2, label: '2 Cups' },
];

function ControlGroup({ icon, label, value, onChange, options, delay = '0s' }) {
  return (
    <Box
      className="slide-up"
      sx={{
        animationDelay: delay,
        animationFillMode: 'backwards',
        p: { xs: 1.5, sm: 2 },
        borderRadius: 3,
        background: alpha(palette.darkRoast, 0.4),
        border: `1px solid ${alpha(palette.crema, 0.05)}`,
      }}
    >
      <Box className="control-section-label">
        {icon}
        <Typography
          component="span"
          sx={{
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: alpha(palette.crema, 0.6),
          }}
        >
          {label}
        </Typography>
      </Box>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, val) => val !== null && onChange(val)}
        size="small"
        sx={{ flexWrap: 'wrap', gap: '6px' }}
      >
        {options.map((opt) => (
          <ToggleButton
            key={opt.value}
            value={opt.value}
            sx={{
              ...(opt.ai && {
                borderStyle: 'dashed !important',
                '&.Mui-selected': {
                  borderStyle: 'solid !important',
                  background: `linear-gradient(135deg, ${alpha(palette.crema, 0.12)}, ${alpha('#8B5CF6', 0.1)})`,
                },
              }),
            }}
          >
            {opt.ai && (
              <AutoAwesomeOutlinedIcon
                sx={{ fontSize: 14, mr: 0.5, opacity: 0.7 }}
              />
            )}
            {opt.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}

export default function BrewControls({
  method, setMethod,
  extraction, setExtraction,
  grinder, setGrinder,
  cups, setCups,
}) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <ControlGroup
        icon={<CoffeeMakerOutlinedIcon sx={{ fontSize: 16 }} />}
        label="Brewing Method"
        value={method}
        onChange={setMethod}
        options={METHODS}
        delay="0.15s"
      />
      <ControlGroup
        icon={<ThermostatOutlinedIcon sx={{ fontSize: 16 }} />}
        label="Extraction Type"
        value={extraction}
        onChange={setExtraction}
        options={EXTRACTIONS}
        delay="0.2s"
      />
      <ControlGroup
        icon={<BlenderOutlinedIcon sx={{ fontSize: 16 }} />}
        label="Grinder"
        value={grinder}
        onChange={setGrinder}
        options={GRINDERS}
        delay="0.25s"
      />
      <ControlGroup
        icon={<LocalCafeOutlinedIcon sx={{ fontSize: 16 }} />}
        label="Number of Cups"
        value={cups}
        onChange={setCups}
        options={CUPS}
        delay="0.3s"
      />
    </Box>
  );
}
