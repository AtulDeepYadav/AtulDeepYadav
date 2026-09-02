import { render, screen } from '@testing-library/react';
import App from './App';

test('renders home page hero heading', () => {
  render(<App />);
  const heading = screen.getByText(/welcome to my portfolio/i);
  expect(heading).toBeInTheDocument();
});
