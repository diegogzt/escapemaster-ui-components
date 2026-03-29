import * as React from 'react';

interface RegistryComponent {
    name: string;
    slug: string;
    component: React.ComponentType<any>;
    defaultProps?: Record<string, any>;
    description?: string;
}
declare const registry: RegistryComponent[];
declare function getComponentBySlug(slug: string): RegistryComponent | undefined;
declare function getAllComponents(): RegistryComponent[];
declare function getComponentSlugs(): string[];

export { type RegistryComponent, getAllComponents, getComponentBySlug, getComponentSlugs, registry };
