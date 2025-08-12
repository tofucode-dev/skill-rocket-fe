import { render } from '@testing-library/react';

import StudentFeatureOrders from './student-feature-orders';

describe('StudentFeatureOrders', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<StudentFeatureOrders />);
    expect(baseElement).toBeTruthy();
  });
});
