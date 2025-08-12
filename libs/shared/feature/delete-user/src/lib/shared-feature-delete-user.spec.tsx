import { render } from '@testing-library/react';

import SharedFeatureDeleteUser from './shared-feature-delete-user';

describe('SharedFeatureDeleteUser', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedFeatureDeleteUser />);
    expect(baseElement).toBeTruthy();
  });
});
