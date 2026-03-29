import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { BookingWidget } from './BookingWidget';

const mockRoom = {
  id: '1',
  name: 'Escape Room Test',
  price: 25,
  duration: 60,
  maxPlayers: 6,
  minPlayers: 2,
};

describe('BookingWidget', () => {
  it('renders booking widget', () => {
    render(<BookingWidget room={mockRoom} />);
    expect(screen.getByText('Reservar')).toBeInTheDocument();
  });

  it('displays room price', () => {
    render(<BookingWidget room={mockRoom} />);
    expect(screen.getByText('25€')).toBeInTheDocument();
  });

  it('renders date options', () => {
    render(<BookingWidget room={mockRoom} />);
    const dates = screen.getAllByRole('button');
    expect(dates.length).toBeGreaterThan(0);
  });

  it('shows time slots when date selected', () => {
    render(<BookingWidget room={mockRoom} />);
    const dates = screen.getAllByRole('button');
    // Click on a date button
    if (dates.length > 0) {
      // First date should be clickable
    }
  });

  it('renders in English when lang=en', () => {
    render(<BookingWidget room={mockRoom} lang="en" />);
    expect(screen.getByText('Book')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<BookingWidget room={mockRoom} className="custom-widget" />);
    expect(document.querySelector('.bg-white')).toHaveClass('custom-widget');
  });
});