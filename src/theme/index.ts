import { createTheme, responsiveFontSizes } from '@mui/material/styles'
import { palette } from './palette'
import { typography } from './typography'

export const lightTheme = responsiveFontSizes(
  createTheme({
    palette,
    typography,
    shape: { borderRadius: 16 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow:
              '0 1px 1px rgba(2,6,23,0.04), 0 4px 6px -1px rgba(2,6,23,0.08), 0 20px 24px -8px rgba(2,6,23,0.12)',
            transition: 'box-shadow 220ms ease, transform 220ms ease',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            textTransform: 'none',
            fontWeight: 700,
            paddingInline: 16,
            paddingBlock: 10,
          },
          containedPrimary: {
            background:
              'linear-gradient(135deg, rgba(124,58,237,1), rgba(6,182,212,1))',
          },
        },
      },
      MuiContainer: {
        styleOverrides: {
          root: { paddingLeft: 16, paddingRight: 16 },
        },
      },
    },
  })
)



