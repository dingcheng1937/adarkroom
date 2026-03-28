export default {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
    testMatch: ['**/tests/**/*.test.js'],
    moduleDirectories: ['node_modules', 'script', 'lib'],
    transform: {},
    // 支持 ES modules
    globals: {
        'ts-jest': {
            useESM: true
        }
    }
};
