import { render, screen } from '@testing-library/react';
import ServicesSection from './ServicesSection';

test('renders three numbered service rows', () => {
  render(<ServicesSection />);
  expect(screen.getByText('01')).toBeInTheDocument();
  expect(screen.getByText(/ad creative design/i)).toBeInTheDocument();
  expect(screen.getByText(/creative producing/i)).toBeInTheDocument();
  expect(screen.getByText(/ai visual production/i)).toBeInTheDocument();
});
