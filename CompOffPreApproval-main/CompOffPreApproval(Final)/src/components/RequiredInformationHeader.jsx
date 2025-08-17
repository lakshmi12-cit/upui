import React from 'react';
import {
  Box,
  Typography,
} from '@mui/material';
import requiredInfoIcon from '../assets/requriedinfo.svg';

// RequiredInformationHeader Component
export const RequiredInformationHeader = ({ title = "Required Information" }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <Box sx={{ mr: 1 }}>
        <img src={requiredInfoIcon} alt="Required Information" />
      </Box>
      <Typography sx={{ fontWeight: 700, fontSize: 16, color: '#111827' }}>
        {title}
      </Typography>
    </Box>
  );
};