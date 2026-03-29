import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: './src/index.ts',
    registry: './src/component-registry.ts',
    'components/ui': './src/components/ui/index.ts',
    'components/layout': './src/components/layout/index.ts',
    'components/content': './src/components/content/index.ts',
    'components/interactive': './src/components/interactive/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
});
