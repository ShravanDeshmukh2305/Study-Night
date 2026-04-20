import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // Base URL for the dev server (Parcel default)
    baseUrl: "http://localhost:1234",
    setupNodeEvents(on, config) {
      // Implement node event listeners here if needed
    },
  },
});
