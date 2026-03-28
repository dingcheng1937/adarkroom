export default {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
    testMatch: ['**/tests/**/*.test.js'],
    moduleDirectories: ['node_modules', 'script', 'lib'],
    transform: {},
    // 覆盖率配置
    collectCoverageFrom: [
        'script/**/*.js',
        '!script/events/**',  // 事件数据文件
        '!**/node_modules/**'
    ],
    coverageThreshold: {
        global: {
            branches: 60,
            functions: 60,
            lines: 60,
            statements: 60
        }
    },
    // 支持 ES modules
    globals: {
        'ts-jest': {
            useESM: true
        }
    }
};
