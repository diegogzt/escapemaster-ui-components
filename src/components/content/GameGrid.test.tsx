import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { GameGrid } from './GameGrid';

describe('GameGrid', () => {
  it('renders children', () => {
    render(
      <GameGrid>
        <div>Child 1</div>
        <div>Child 2</div>
      </GameGrid>
    );
    expect(screen.getByText('Child 1')).toBeInTheDocument();
    expect(screen.getByText('Child 2')).toBeInTheDocument();
  });

  it('applies default 3 column grid', () => {
    render(<GameGrid />);
    expect(document.querySelector('.grid')).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3');
  });

  it('applies 2 column grid', () => {
    render(<GameGrid columns={2} />);
    expect(document.querySelector('.grid')).toHaveClass('grid-cols-1', 'sm:grid-cols-2');
  });

  it('applies 4 column grid', () => {
    render(<GameGrid columns={4} />);
    expect(document.querySelector('.grid')).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3', 'xl:grid-cols-4');
  });

  it('applies custom className', () => {
    render(<GameGrid className="custom-grid" />);
    expect(document.querySelector('.grid')).toHaveClass('custom-grid');
  });
});