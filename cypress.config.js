const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'fiq9cb',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
