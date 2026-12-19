import type { Config } from '@jest/types';

const config: Config.InitialOptions = {
  roots: ['<rootDir>'],

  transform: {
    // Transform JS as well so ESM-only dependencies (e.g. `ai` v7) are
    // compiled to CommonJS for Jest's Node 22 runtime.
    '^.+\\.[tj]sx?$': ['ts-jest', { diagnostics: false, tsconfig: { module: 'commonjs', allowJs: true } }],
  },

  transformIgnorePatterns: [
    // Allow ESM packages in both hoisted and pnpm virtual-store layouts.
    '/node_modules/(?!(\.pnpm/[^/]+/node_modules/)?(ai|@ai-sdk|@workflow|@vercel/oidc)/)',
  ],

  moduleNameMapper: {
    '^obsidian$': '<rootDir>/__mocks__/obsidian.ts',
    '^tiktoken/init$': '<rootDir>/__mocks__/tiktoken/init.ts',
    '^tiktoken/tiktoken_bg.wasm$': '<rootDir>/__mocks__/tiktoken/wasm.ts',
    '^./services/logger$': '<rootDir>/__mocks__/services/logger.ts',
    '^../services/logger$': '<rootDir>/__mocks__/services/logger.ts',
    '^../../services/logger$': '<rootDir>/__mocks__/services/logger.ts',
    '^react$': '<rootDir>/../../node_modules/react',
    '^react-dom$': '<rootDir>/../../node_modules/react-dom',
    '^react-dom/client$': '<rootDir>/../../node_modules/react-dom/client',
  },

  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],

  testEnvironment: 'node',

  testMatch: ['**/**/*.test.ts', '**/**/*.test.tsx'],

  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

  testTimeout: 30000,

  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/services/patch-engine/testing/',
  ],
};

export default config;
