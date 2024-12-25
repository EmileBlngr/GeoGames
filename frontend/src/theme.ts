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
export const geogamesBlue = '#0033A0';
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

//Continents
export const africaOrange = 'rgba(249, 141, 0, 0.5)';
export const americaGreen = 'rgba(0, 133, 7, 0.5)';
export const asiaRed = 'rgba(238, 48, 0, 0.5)';
export const europeBlue = 'rgba(22, 96, 191, 0.5)';
export const oceaniaPurple = 'rgba(90, 14, 164, 0.5)';

export const headerHeight = 80;
export const navIndicatorHeight = 30;

const geogamesTheme = createTheme(
  {
    palette: {
      primary: {
        main: black
      },
      secondary: {
        main: white
      },
      common: {
        white: white,
        black: '#000000'
      },
      error: {
        main: '#f44336',
        light: 'rgba(244, 67, 54, 0.75)'
      },
      success: {
        main: '#4caf50',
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
    },
    shadows: [
      'none',
      '0px 1px 3px, 0px 1px 1px, 0px 2px 1px ',
      '0px 3px 6px',
      '0px 4px 8px',
      '0px 6px 10px',
      '0px 8px 12px',
      '0px 10px 14px',
      '0px 12px 16px',
      '0px 14px 18px',
      '0px 16px 20px',
      '0px 18px 22px',
      '0px 20px 24px',
      '0px 22px 26px',
      '0px 24px 28px',
      '0px 26px 30px',
      '0px 28px 32px',
      '0px 30px 34px',
      '0px 32px 36px',
      '0px 34px 38px',
      '0px 36px 40px',
      '0px 38px 42px',
      '0px 40px 44px',
      '0px 42px 46px',
      '0px 44px 48px',
      '0px 46px 50px'
    ],
    typography: {
      fontFamily: '"Rethink Sans", sans-serif',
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
        fontSize: '1.4rem',
        fontWeight: 900
      },
      h2: {
        fontSize: '1.2rem',
        fontWeight: 700
      },
      h3: {
        fontSize: '1.05rem',
        fontWeight: 'normal'
      },
      button: {
        fontWeight: 'bold'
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
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: darkBlue,
            color: white
          },
          arrow: {
            color: darkBlue
          }
        }
      }
    },
    breakpoints: {
      values: {
        xs: 450,
        sm: 700,
        md: 960,
        lg: 1280,
        xl: 1536
      }
    }
  },
  frFR
);

export default geogamesTheme;
