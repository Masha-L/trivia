import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('preserves the event information and registration destinations', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'WHAT AND WHEN?' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /Register/ })).toHaveLength(2);
  expect(screen.getByRole('link', { name: 'Donate' })).toHaveAttribute('href', 'https://www.queercovidrelief.com/');
});
