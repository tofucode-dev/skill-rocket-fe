import { render } from '@testing-library/react';

import SharedFeatureUserSettings from './shared-feature-user-settings';

describe('SharedFeatureUserSettings', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedFeatureUserSettings />);
    expect(baseElement).toBeTruthy();
  });
});
