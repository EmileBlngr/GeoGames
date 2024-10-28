/* eslint-disable no-unused-vars */
// src/types/theme.d.ts
import { PaletteOptions, Palette } from '@mui/material/styles/createPalette';

declare module '@mui/material/styles/createPalette' {
  interface PaletteOptions {
    card: {
      gradient?: string;
    };
    button: {
      gradient?: string;
      secondary: string;
    };
  }
  interface Palette {
    card: {
      gradient?: string;
    };
    button: {
      gradient?: string;
      secondary: string;
    };
  }
}
