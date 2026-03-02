import js from '@eslint/js';
import pluginImport from 'eslint-plugin-import-x';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';

export default [
    js.configs.recommended,
    pluginImport.flatConfigs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.node, ...globals.es2021 },
        },
        settings: {
            'import-x/resolver': {
                alias: { map: [['@', './src']], extensions: ['.js', '.ts', '.json'] },
                node: { extensions: ['.js', '.ts', '.json'] },
            },
        },
    },
    {
        files: ['src/**/*.ts'],
        languageOptions: {
            parser: tsparser,
            parserOptions: {
                ecmaVersion: 'latest',
                sourceType: 'module',
                project: './tsconfig.eslint.json',
            },
        },
        plugins: { '@typescript-eslint': tseslint },
        rules: {
            ...tseslint.configs.recommended.rules,
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
            'import-x/no-unresolved': 'error',
        },
    },
    prettierConfig,
    { ignores: ['node_modules/**', 'dist/**'] },
];
