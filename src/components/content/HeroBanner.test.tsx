import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { HeroBanner } from './HeroBanner';

describe('HeroBanner', () => {
  it('renders title', () => {
    render(<HeroBanner title="Escape Rooms" />);
    expect(screen.getByText('Escape Rooms')).toBeInTheDocument();
  });

  it('renders subtitle when provided', () => {
    render(<HeroBanner title="Escape Rooms" subtitle="Find your adventure" />);
    expect(screen.getByText('Find your adventure')).toBeInTheDocument();
  });

  it('renders CTA when text and link provided', () => {
    render(<HeroBanner title="Escape Rooms" ctaText="Explore" ctaLink="/rooms" />);
    const link = screen.getByRole('link', { name: /explore/i });
    expect(link).toHaveAttribute('href', '/rooms');
  });

  it('does not render CTA when only text provided', () => {
    render(<HeroBanner title="Escape Rooms" ctaText="Explore" />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('applies background image via style', () => {
    render(<HeroBanner title="Test" imageUrl="https://example.com/bg.jpg" />);
    expect(document.querySelector('.bg-gradient-to-br')).toHaveStyle({ backgroundImage: 'url(https://example.com/bg.jpg)' });
  });

  it('applies custom className', () => {
    render(<HeroBanner title="Test" className="custom-banner" />);
    expect(document.querySelector('.bg-gradient-to-br')).toHaveClass('custom-banner');
  });

  it('forwards ref', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<HeroBanner ref={ref} title="Test" />);
    expect(ref.current).toBeInTheDocument();
  });
});