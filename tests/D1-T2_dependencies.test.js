/**
 * Test suite: D1-T2 — Install Dependencies
 * 
 * Verifies that all required runtime and development dependencies 
 * are present in package.json and that the 'dev' script is correctly configured.
 */

const fs = require('fs');
const path = require('path');

const pkgPath = path.resolve(__dirname, '../package.json');
let pkg;

beforeAll(() => {
    const raw = fs.readFileSync(pkgPath, 'utf-8');
    pkg = JSON.parse(raw);
});

describe('D1-T2 — Dependencies and Scripts', () => {
    
    test('required runtime dependencies are present', () => {
        const expectedDeps = [
            'express',
            'sqlite3',
            'express-session',
            'dotenv',
            'cors'
        ];
        
        expect(pkg.dependencies).toBeDefined();
        expectedDeps.forEach(dep => {
            expect(pkg.dependencies[dep]).toBeDefined();
        });
    });

    test('required development dependencies are present', () => {
        const expectedDevDeps = [
            'jest',
            'nodemon'
        ];
        
        expect(pkg.devDependencies).toBeDefined();
        expectedDevDeps.forEach(dep => {
            expect(pkg.devDependencies[dep]).toBeDefined();
        });
    });

    test('dev script uses nodemon', () => {
        expect(pkg.scripts.dev).toBe('nodemon server.js');
    });

    test('node_modules directory exists', () => {
        const nodeModulesPath = path.resolve(__dirname, '../node_modules');
        expect(fs.existsSync(nodeModulesPath)).toBe(true);
    });

    test('package-lock.json exists', () => {
        const lockPath = path.resolve(__dirname, '../package-lock.json');
        expect(fs.existsSync(lockPath)).toBe(true);
    });
});
