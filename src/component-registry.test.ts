import { describe, it, expect } from 'vitest';
import { getComponentBySlug, getAllComponents, getComponentSlugs } from './component-registry';

describe('Component Registry', () => {
  it('returns component by valid slug', () => {
    const component = getComponentBySlug('hero-banner');
    expect(component).toBeDefined();
    expect(component?.slug).toBe('hero-banner');
    expect(component?.name).toBe('Hero Banner');
  });

  it('returns undefined for invalid slug', () => {
    const component = getComponentBySlug('non-existent');
    expect(component).toBeUndefined();
  });

  it('returns all components', () => {
    const components = getAllComponents();
    expect(components.length).toBeGreaterThan(0);
  });

  it('returns all slugs', () => {
    const slugs = getComponentSlugs();
    expect(slugs).toContain('hero-banner');
    expect(slugs).toContain('game-card');
    expect(slugs).toContain('booking-widget');
  });

  it('contains all required slugs for CMS', () => {
    const slugs = getComponentSlugs();
    const requiredSlugs = [
      'hero-banner',
      'hero-search-bar',
      'game-grid',
      'game-card',
      'section-container',
      'container',
      'section-title',
      'advanced-filters',
      'auth-status',
      'booking-widget',
      'chat-widget',
      'map-search',
      'user-dashboard',
    ];
    
    for (const slug of requiredSlugs) {
      expect(slugs).toContain(slug);
    }
  });

  it('each component has required properties', () => {
    const components = getAllComponents();
    
    for (const component of components) {
      expect(component).toHaveProperty('name');
      expect(component).toHaveProperty('slug');
      expect(component).toHaveProperty('component');
      expect(typeof component.name).toBe('string');
      expect(typeof component.slug).toBe('string');
      expect(component.component).toBeDefined();
    }
  });
});