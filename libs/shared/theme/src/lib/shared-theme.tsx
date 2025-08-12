import { createTheme } from '@mui/material';

/*E0CDFF*/
export const selectedGameHighlight = '#7177EFA5';
export const selectedGameHighlightLight = '#7177EF25';
export const cardBackground = '#252239';
export const cardHoverHighlight = '#6f43c625';
export const fontWhite = '#fff8f8';
export const fontSecondary = '#ffffffb2';
export const defaultFont = 'Orbitron, sans-serif';
export const disabledGray = '#7575754C';
export const borderGray = '#a0a09652';
export const formFieldHeight = 75;
export const backgroundPaper = '#14112a';
export const primary = '#6f43c6';
export const secondary = '#fdd835';
export const error = '#E43F3F';
export const warning = '#fdd835';
export const success = '#4caf50';
export const info = '#2196f3';

export const skillRocketMUITheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: primary
    },
    secondary: {
      main: secondary
    },
    error: {
      main: error
    },
    warning: {
      main: warning
    },
    success: {
      main: success
    },
    info: {
      main: info
    },
    background: {
      paper: backgroundPaper,
      default: '#04041a'
    },
    text: {
      primary: fontWhite,
      secondary: fontSecondary
    }
  },
  typography: {
    fontFamily: 'Orbitron',
    fontWeightRegular: 500
  },
  components: {
    MuiIconButton: {
      defaultProps: {
        disableRipple: true
      }
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true
      }
    },
    MuiTooltip: {
      defaultProps: {
        arrow: true
      }
    },
    MuiAppBar: {
      defaultProps: {
        color: 'default'
      }
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          maxHeight: '500px',
          border: `1px solid ${borderGray}`,
          borderRadius: '8px'
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          ':last-of-type': {
            '.MuiTableCell-body': {
              borderBottom: 'none'
            }
          }
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          minHeight: '65px',
          padding: '12px'
        },
        body: {
          color: fontSecondary,
          whiteSpace: 'nowrap'
        },
        stickyHeader: {
          backgroundColor: backgroundPaper,
          borderBottom: 'none'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '8px'
        }
      }
    },
    MuiAlert: {
      styleOverrides: {
        standardSuccess: {
          borderLeftColor: success
        },
        standardInfo: {
          borderLeftColor: info
        },
        standardWarning: {
          borderLeftColor: warning
        },
        standardError: {
          borderLeftColor: error
        },
        root: {
          borderLeft: '5px solid transparent',
          boxShadow: '0px 4px 8px rgb(0 0 0 / 10%)',
          padding: '5px 18px',
          fontWeight: 500
        }
      }
    }
  },
  spacing: 8,
  shape: {
    borderRadius: 4
  }
});
