const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4174/pbd/',
    headless: true,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'python3 -m http.server 4174 --bind 127.0.0.1 --directory ..',
    url: 'http://127.0.0.1:4174/pbd/',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
