import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Spinner from './Spinner';

describe('Spinner component', () => {
  it('renders a loading spinner container', () => {
    const { container } = render(<Spinner />);
    expect(container.querySelector('.loadingSpinnerContainer')).toBeInTheDocument();
  });
});
