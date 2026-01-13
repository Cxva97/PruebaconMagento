const { defineConfig } = require("cypress");

module.exports = defineConfig({
  viewportHeight: 695,
  viewportWidth : 1111,
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    //baseUrl: 'https://magento2demo.firebearstudio.com/admin_k1b5n8',
    retries:{
      openMode: 1
    }
  },
});
