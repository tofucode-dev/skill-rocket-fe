import { CssBaseline, styled, ThemeProvider } from '@mui/material';
import { ThemeProvider as StyledComponentsThemeProvider } from 'styled-components';
import { skillRocketMUITheme } from '@skill-rocket-fe/shared/theme';
import { FC } from 'react';
import { BrowserRouter } from 'react-router-dom';
import './i18n';
import './reset.css';
import { store } from './state/state';
import { Provider } from 'react-redux';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

const StyledApp = styled('div')(({ theme }) => ({
  display: 'flex',
  fontFamily: theme.typography.fontFamily
}));

export const AppProviders: FC = ({ children }) => {
  dayjs.extend(customParseFormat);
  return (
    <Provider store={store}>
      <ThemeProvider theme={skillRocketMUITheme}>
        <StyledComponentsThemeProvider theme={skillRocketMUITheme}>
          <CssBaseline enableColorScheme />
          <StyledApp>
            <BrowserRouter>{children}</BrowserRouter>
          </StyledApp>
        </StyledComponentsThemeProvider>
      </ThemeProvider>
    </Provider>
  );
};
