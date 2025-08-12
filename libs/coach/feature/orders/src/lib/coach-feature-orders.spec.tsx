import { render } from '@testing-library/react';

import CoachFeatureOrders from './coach-feature-orders';

describe('CoachFeatureOrders', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoachFeatureOrders />);
    expect(baseElement).toBeTruthy();
  });
});
