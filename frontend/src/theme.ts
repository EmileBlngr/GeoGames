import { createTheme } from '@mui/material/styles';
import { frFR } from '@mui/material/locale';

export const lighterBlue = '#E2EDF5';
export const black = '#3d3c3a';
export const sidebarWidth = 56;
export const red = '#D84E11';
export const lightRed = '#FBEDE6';

export const blue = '#2576B0';
export const darkBlue = '#1C3557';
export const white = '#ffffff';
export const placeholderGrey = '#9BA7B7';
export const paleBlue = '#D3E0F2';
export const warning = '#F89B2D';
export const grey = '#E4EBF4';
export const lightGrey = '#F5F8FC';
export const otherLightGrey = '#F5F5F5';
export const disabledGrey = '#CDD2D9';
export const disableItemMenuColor = '#8BA0B621';
export const disabledInputBackground = '#E0E3E8';
export const secondaryGrey = '#A1ABB9';
export const green = '#60BC64';
export const lightGreen = '#d9f9d9';
export const orange = '#F89B2D';
export const lightOrange = '#FFEFD1';
export const dividerGrey = '#E1E9F4';
export const avatarBackground = '#0033A0';
export const darkgray = 'darkgray';

export const headerHeight = 80;
export const navIndicatorHeight = 60;

const geogamesTheme = createTheme(
  {
    palette: {
      primary: {
        main: blue
      },
      secondary: {
        main: blue
      },
      common: {
        white: white,
        black: '#000000'
      },
      error: {
        main: red,
        light: '#FBEDE6'
      },
      success: {
        main: green,
        light: lightGreen
      },
      warning: {
        main: orange,
        light: lightOrange
      },
      info: {
        main: darkBlue
      },
      text: {
        primary: '#000000',
        secondary: '#FFFFFF'
      },
      divider: dividerGrey,
      background: {
        default: lightGrey
      },
      card: {
        gradient:
          'linear-gradient(90deg, rgba(11,118,255,1) 0%, rgba(70,134,230,1) 100%)'
      },
      button: {
        gradient:
          'linear-gradient(90deg, rgba(34,82,186,1) 0%, rgba(0,51,160,1) 100%)',
        secondary: white
      }
      // TODO: add other colors
    },
    typography: {
      fontFamily: '"Rethink Sans", sans-serif', // Appliquez la police ici
      fontSize: 14,
      body1: {
        fontSize: '1rem',
        fontWeight: 400
      },
      body2: {
        fontSize: '0.875rem',
        fontWeight: 400
      },
      h1: {
        fontSize: '1.375rem',
        fontWeight: 900
      }
    },
    mixins: {
      toolbar: {
        minHeight: 80
      }
    },
    shape: {
      borderRadius: 8
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 24
          },
          containedSizeMedium: {
            fontSize: 16,
            fontWeight: 900,
            paddingBlock: 10,
            paddingInline: 24,
            minWidth: 120
          }
        }
      },
      MuiTab: {
        styleOverrides: {
          root: {
            color: darkgray,
            textTransform: 'none',
            flex: 1
          }
        }
      },
      MuiListItemIcon: {
        styleOverrides: {
          root: {
            minWidth: 28
          }
        }
      },
      MuiListItemText: {
        styleOverrides: {
          inset: {
            paddingLeft: 28
          }
        }
      },
      MuiCssBaseline: {
        styleOverrides: {
          '@global': {
            input: {
              '&[type=number]': {
                MozAppearance: 'textfield'
              },
              '&::-webkit-outer-spin-button': {
                WebkitAppearance: 'none',
                margin: 0
              },
              '&::-webkit-inner-spin-button': {
                WebkitAppearance: 'none',
                margin: 0
              }
            }
          }
        }
      },
      MuiTablePagination: {
        styleOverrides: {
          selectLabel: {
            color: placeholderGrey,
            fontWeight: 'bold'
          },
          displayedRows: {
            color: darkBlue,
            fontWeight: 'bold'
          },
          input: {
            border: `1px solid ${placeholderGrey}`,
            borderRadius: '5px'
          },
          selectIcon: {
            color: darkBlue
          }
        }
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            '&.Mui-disabled': {
              backgroundColor: disabledInputBackground
            }
          }
        }
      },
      MuiSwitch: {
        styleOverrides: {
          colorSecondary: {
            '&.Mui-disabled': {
              opacity: 0.6,
              color: blue
            }
          },
          track: {
            '$Mui-disabled$Mui-checked + &': {
              opacity: 0.1,
              backgroundColor: blue
            }
          }
        }
      },
      MuiChip: {
        styleOverrides: {
          root: {
            height: 28
          }
        }
      }
    },
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 960,
        lg: 1280,
        xl: 1536
      }
    }
  },
  frFR
);

export default geogamesTheme;
