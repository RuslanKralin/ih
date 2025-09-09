import { ruRU } from '@mui/x-date-pickers/locales'

const lightTheme = {
  palette: {
    action: {
      active: '#6B7280',
      focus: 'rgba(55, 65, 81, 0.12)',
      hover: 'rgba(55, 65, 81, 0.04)',
      selected: 'rgba(55, 65, 81, 0.08)',
      disabledBackground: 'rgba(55, 65, 81, 0.12)',
      disabled: 'rgba(55, 65, 81, 0.26)'
    },
    background: {
      default: '#fff',
      paper: 'rgb(255, 255, 255)',
      rare: '#fff',
      header: 'rgba(255, 255, 255, 0.8)'
    },
    primary: {
      main: '#003A78',
      light: '#003A78',
      dark: '#212636',
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: '#10B981',
      light: '#3FC79A',
      dark: '#rgba(255, 255, 255, 0.04)',
      contrastText: '#FFFFFF'
    },
    success: {
      main: '#228B22',
      light: '#43C6B7',
      dark: '#0E8074',
      contrastText: '#FFFFFF'
    },
    info: {
      main: '#2196F3',
      light: '#64B6F7',
      dark: '#0B79D0',
      contrastText: '#FFFFFF'
    },
    warning: {
      main: '#FFB020',
      light: '#FFBF4C',
      dark: '#B27B16',
      contrastText: '#FFFFFF'
    },
    error: {
      main: '#922E2E',
      light: '#DA6868',
      dark: '#922E2E',
      contrastText: '#FFFFFF'
    },
    text: {
      primary: 'rgb(47, 55, 70)',
      secondary: 'rgb(47, 55, 70)',
      disabled: '#B3B9C6'
    },
    grey: {
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6c737f',
      600: '#4B5563',
      700: 'rgba(17, 25, 39, 0.12)',
      800: '#D1D5DB',
      900: '#111827'
    },
    divider: '#D1D5DB'
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 13,
    htmlFontSize: 15,
    h1: {
      fontSize: '2rem'
    },
    h2: {
      fontSize: '1.6rem'
    },
    h3: {
      fontSize: '1.35rem'
    },
    h4: {
      fontSize: '1.2rem'
    },
    h5: {
      fontSize: '1rem'
    },
    h6: {
      fontSize: '0.9rem'
    },
    body1: {
      fontSize: '0.9rem'
    },
    body2: {
      fontSize: '0.8rem'
    },
    button: {
      fontSize: '0.8rem'
    },
    caption: {
      fontSize: '0.7rem'
    },
    overline: {
      fontSize: '0.7rem'
    }
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        input: {
          WebkitTextFillColor: '#111827',
          WebkitBoxShadow: '0 0 0px 1000px linear-gradient(65.7deg, -67.89%, 125.28%) inset',
          transition: 'background-color 5000s ease-in-out 0s'
        },
        notchedOutline: {
          borderColor: '#D1D5DB'
        }
      }
    },

    MuiButton: {
      styleOverrides: {
        containedSecondary: {
          '&:hover': {
            backgroundColor: '#0E8074'
          }
        }
      }
    },

    MuiInputBase: {
      styleOverrides: {
        root: {
          marginTop: '0px !important'
        }
      }
    },

    MuiFormHelperText: {
      styleOverrides: {
        root: {
          color: 'red!important'
        }
      }
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgb(248, 249, 250)',
          '.MuiTableCell-root': {
            color: 'rgb(47, 55, 70)'
          }
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {}
      }
    },
    MuiTable: {
      styleOverrides: {
        root: {}
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {}
      }
    },
    MuiAlert: {
      styleOverrides: {
        standardError: {
          backgroundColor: 'rgb(254, 252, 252)',
          color: 'rgb(101, 91, 90)',
          fontSize: 16
        }
      }
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgb(195, 196, 249)',
          '& .MuiLinearProgress-barColorPrimary': {
            backgroundColor: 'rgb(99, 102, 241)'
          }
        }
      }
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarColor: 'rgba(55, 65, 81, 0.04) #FFF',
          '&::-webkit-scrollbar, & *::-webkit-scrollbar': {
            backgroundColor: '#FFF'
          },
          '&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb': {
            borderRadius: 8,
            backgroundColor: 'rgba(55, 65, 81, 0.04)',
            minHeight: 24,
            border: '3px solid rgba(55, 65, 81, 0.04)'
          },
          '&::-webkit-scrollbar-thumb:focus, & *::-webkit-scrollbar-thumb:focus': {
            backgroundColor: 'rgba(17, 25, 39, 0.12)'
          },
          '&::-webkit-scrollbar-thumb:active, & *::-webkit-scrollbar-thumb:active': {
            backgroundColor: 'rgba(17, 25, 39, 0.12)'
          },
          '&::-webkit-scrollbar-thumb:hover, & *::-webkit-scrollbar-thumb:hover': {
            backgroundColor: 'rgba(17, 25, 39, 0.12)'
          },
          '&::-webkit-scrollbar-corner, & *::-webkit-scrollbar-corner': {
            backgroundColor: 'rgba(17, 25, 39, 0.12)'
          }
        }
      }
    },
    textField: {
      backgroundColor: '#fff'
    },
    errorHelperText: {
      color: 'red',
      backgroundColor: 'red',
      margin: 0,
      paddingLeft: 10
    }
  },
  ruRU
}

export default lightTheme
