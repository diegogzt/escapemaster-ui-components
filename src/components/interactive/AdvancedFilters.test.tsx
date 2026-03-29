import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { AdvancedFilters } from './AdvancedFilters';

describe('AdvancedFilters', () => {
  it('renders filter button', () => {
    render(<AdvancedFilters />);
    expect(screen.getByRole('button', { name: /filtros/i })).toBeInTheDocument();
  });

  it('renders filter button in English', () => {
    render(<AdvancedFilters lang="en" />);
    expect(screen.getByRole('button', { name: /filters/i })).toBeInTheDocument();
  });

  it('opens filters panel on click', () => {
    render(<AdvancedFilters />);
    const button = screen.getByRole('button', { name: /filtros/i });
    fireEvent.click(button);
    expect(screen.getByText(/filtros avanzados/i)).toBeInTheDocument();
  });

  it('calls onApply with filter state', () => {
    const onApply = vi.fn();
    render(<AdvancedFilters onApply={onApply} />);
    
    const button = screen.getByRole('button', { name: /filtros/i });
    fireEvent.click(button);
    
    const applyButton = screen.getByRole('button', { name: /aplicar/i });
    fireEvent.click(applyButton);
    
    expect(onApply).toHaveBeenCalled();
  });
});