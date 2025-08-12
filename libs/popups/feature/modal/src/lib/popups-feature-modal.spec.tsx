import { render } from '@testing-library/react';

import PopupsFeatureModal from './popups-feature-modal';

describe('PopupsFeatureModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PopupsFeatureModal />);
    expect(baseElement).toBeTruthy();
  });
});
