import path from 'path';
import { defineConfig } from 'vite';
import dts from 'unplugin-dts/vite';

export default defineConfig(({ mode }) => {
  const libRoot = 'src';
  const appRoot = 'src/app-public';

  return {
    root: mode === 'production' ? '' : appRoot,
    resolve: {
      alias: {
        '@shared': path.resolve(import.meta.dirname, 'src/shared'),
      },
    },
    build: {
      outDir: path.resolve(import.meta.dirname, 'dist'),
      emptyOutDir: true,
      lib: {
        name: 'ksef-pdf-generator',
        entry: path.resolve(import.meta.dirname, libRoot, 'index.ts'),
        formats: ['es', 'umd'],
        fileName: 'ksef-pdf-generator',
      },
      rollupOptions: {
        external: [/\.spec\.ts$/, /\.test\.ts$/, 'src/app-public'],
      },
    },

    test: {
      root: import.meta.dirname,
      globals: true,
      environment: 'jsdom',
      include: ['src/**/*.spec.{ts,tsx}', 'src/**/*.test.{ts,tsx}'],
      exclude: [
        'node_modules',
        'dist',
        'cypress',
        '**/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsup,build,eslint,prettier}.config.*',
      ],
      coverage: {
        provider: 'v8',
        reporter: ['text-summary', 'lcov', 'html'],
      },
      setupFiles: ['src/shared/mocks/functions.mock.ts'],
    },

    plugins: [
      dts({
        entryRoot: libRoot,
        insertTypesEntry: true,
        exclude: ['src/app-public', 'src/**/*.spec.ts', 'src/**/*.test.ts'],
      }),
    ],

    server: {
      port: 5173,
    },
  };
});
