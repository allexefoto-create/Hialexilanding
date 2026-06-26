import { fireEvent, render, screen } from '@testing-library/react';
import MotionSnapshots from './MotionSnapshots';

test('renders motion snapshot play buttons and starts a video on click', () => {
  render(<MotionSnapshots />);

  const playButtons = screen.getAllByRole('button', { name: /play .+ video/i });
  expect(playButtons).toHaveLength(6);

  fireEvent.click(playButtons[0]);

  const video = screen.getByLabelText(/cmsa 204 video/i);
  expect(video).toBeInTheDocument();
  expect(video).toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('playsinline');
});
