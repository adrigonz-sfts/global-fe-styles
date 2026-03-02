import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
    plugins: [
        dts({
            include: ['src/**/*.ts'],
            tsconfigPath: './tsconfig.json',
        }),
    ],
    resolve: {
        alias: { '@': resolve(__dirname, './src') },
    },
    build: {
        lib: {
            entry: resolve(__dirname, 'src/index.ts'),
            name: 'SharedStyles',
            fileName: (format) => `global-fe-styles.${format}.js`,
            formats: ['es', 'umd'],
        },
        rollupOptions: {
            external: [],
            output: {
                globals: {},
                assetFileNames: 'index.[ext]',
            },
        },
    },
});
