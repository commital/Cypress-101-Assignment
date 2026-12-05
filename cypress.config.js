const { defineConfig } = require('cypress');
const { lighthouse, prepareAudit } = require('cypress-plugin-lighthouse');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.testmuai.com/selenium-playground/',
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser = {}, launchOptions) => {
        prepareAudit(launchOptions);
      });

      on('task', {
        lighthouse: lighthouse(),
      });

      return config;
    },
    video: true,
    screenshotOnRunFailure: true,
    chromeWebSecurity: false,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
  },
});
