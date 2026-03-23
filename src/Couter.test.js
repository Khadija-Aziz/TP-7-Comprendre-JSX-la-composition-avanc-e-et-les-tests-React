import { render, screen, fireEvent } from '@testing-library/react';
import MonCounter from './MonCounter';

test('incrémente le compteur au clic', () => {
  render(<MonCounter />);
  const button = screen.getByText('+');
  fireEvent.click(button);
  expect(screen.getByText('Compteur : 1')).toBeInTheDocument();
});