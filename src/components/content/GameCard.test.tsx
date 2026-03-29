import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { GameCard } from './GameCard';

const mockGame = {
  id: '1',
  name: 'Escape Room Madrid',
  city: 'Madrid',
  players_min: 2,
  players_max: 6,
  duration: 60,
  difficulty: 4,
  price_min: 25,
  rating: 4.8,
  reviews_count: 120,
  images: ['https://example.com/image.jpg'],
  themes: [{ theme: { name: 'Terror', slug: 'terror' } }],
  pricing_model: 'per_person' as const,
};

describe('GameCard', () => {
  it('renders game information', () => {
    render(<GameCard game={mockGame} />);
    
    expect(screen.getByText('Escape Room Madrid')).toBeInTheDocument();
    expect(screen.getByText('Madrid')).toBeInTheDocument();
    expect(screen.getByText('25€')).toBeInTheDocument();
  });

  it('displays rating', () => {
    render(<GameCard game={mockGame} />);
    expect(screen.getByText('4.8')).toBeInTheDocument();
  });

  it('displays player range', () => {
    render(<GameCard game={mockGame} />);
    expect(screen.getByText('2-6')).toBeInTheDocument();
  });

  it('handles game without images', () => {
    const gameNoImage = { ...mockGame, images: [] };
    render(<GameCard game={gameNoImage} />);
    expect(screen.getByText('Escape Room Madrid')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<GameCard game={mockGame} className="custom-class" />);
    const link = screen.getByRole('link');
    expect(link).toHaveClass('custom-class');
  });

  it('renders with Spanish lang by default', () => {
    render(<GameCard game={mockGame} />);
    expect(screen.getByText('Madrid')).toBeInTheDocument();
  });

  it('renders with English lang', () => {
    render(<GameCard game={mockGame} lang="en" />);
    expect(screen.getByText('Escape Room Madrid')).toBeInTheDocument();
  });
});