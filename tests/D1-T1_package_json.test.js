/**
 * Test suite: D1-T1 — Initialize Node Project
 *
 * Tests that package.json was correctly initialized and manually updated
 * per the project plan and reviewer feedback.
 *
 * ⚠️  Requires Jest to be installed (D1-T2) before running:
 *       npm install --save-dev jest
 *       npx jest tests/D1-T1_package_json.test.js
 */

const fs = require("fs");
const path = require("path");

// Resolve package.json from the project root (one level up from /tests)
const pkgPath = path.resolve(__dirname, "../package.json");

// Parse once for all tests
let pkg;
beforeAll(() => {
  const raw = fs.readFileSync(pkgPath, "utf-8");
  pkg = JSON.parse(raw);
});

describe("D1-T1 — package.json structure", () => {
  // Basic existence check — if the file is missing, all tests would fail anyway
  test("package.json exists at the project root", () => {
    expect(fs.existsSync(pkgPath)).toBe(true);
  });

  test('name is "link_in_bio"', () => {
    expect(pkg.name).toBe("link_in_bio");
  });

  test("description is not empty", () => {
    expect(pkg.description).toBeTruthy();
    expect(pkg.description.length).toBeGreaterThan(0);
  });

  // Critical: entry point must match the project plan file structure
  test('main entry point is "server.js"', () => {
    expect(pkg.main).toBe("server.js");
  });

  describe("scripts", () => {
    test('"start" script exists and runs server.js with node', () => {
      expect(pkg.scripts).toBeDefined();
      expect(pkg.scripts.start).toBe("node server.js");
    });

    test('"dev" script exists', () => {
      expect(pkg.scripts.dev).toBeDefined();
    });

    test('"test" script exists', () => {
      expect(pkg.scripts.test).toBeDefined();
    });
  });

  // Reviewer fix #1 — author must not be empty
  test("author is not empty", () => {
    expect(pkg.author).toBeTruthy();
    expect(pkg.author.length).toBeGreaterThan(0);
  });

  // Reviewer fix #2 — license changed to MIT
  test('license is "MIT"', () => {
    expect(pkg.license).toBe("MIT");
  });

  // Guard: no dependencies should exist yet — that is D1-T2's responsibility
  test("no runtime dependencies installed yet (deferred to D1-T2)", () => {
    expect(pkg.dependencies).toBeUndefined();
  });
});
