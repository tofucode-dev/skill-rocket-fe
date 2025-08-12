import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom';

import App from './app/app';
import { AppProviders } from './app-providers';
import './i18n';

ReactDOM.render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
  document.getElementById('root')
);
