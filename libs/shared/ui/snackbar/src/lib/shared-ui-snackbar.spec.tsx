import { render } from '@testing-library/react';

import SharedUiSnackbar from './shared-ui-snackbar';

describe('SharedUiSnackbar', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedUiSnackbar />);
    expect(baseElement).toBeTruthy();
  });
});
