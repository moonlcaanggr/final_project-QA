
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://opensource-demo.orangehrmlive.com",
    pageLoadTimeout: 120000,
    defaultCommandTimeout: 15000,
     retries: { runMode: 2, openMode: 1 },
     
    setupNodeEvents(on, config) {
    },
  },
});

