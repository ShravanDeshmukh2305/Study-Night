// End-to-End tests for navigation behavior
// Tests that clicking each menu item navigates to the correct page

describe("Navigation Menu", () => {
  // Visit the app before each test to ensure a clean state
  beforeEach(() => {
    cy.visit("http://localhost:1234");
  });

  it("should navigate to the Card Sets page when 'Card Sets' is clicked", () => {
    // Click the Card Sets nav item using its data-cy attribute
    cy.get("[data-cy='nav_cardset']").click();
    // Verify the Study Set Library header is visible
    cy.get("[data-cy='study-set-header']").should("be.visible");
    cy.get("[data-cy='study-set-header']").should("contain.text", "Study Set Library");
  });

  it("should navigate to the About page when 'About' is clicked", () => {
    // Click the About nav item
    cy.get("[data-cy='nav_about']").click();
    // Verify the About page header is visible
    cy.get("[data-cy='about_page']").should("be.visible");
    cy.get("[data-cy='about_page']").should("contain.text", "About Study Night");
  });

  it("should navigate to the Home page when 'Home' is clicked", () => {
    // First navigate away from home
    cy.get("[data-cy='nav_about']").click();
    // Now click Home to go back
    cy.get("[data-cy='nav_home']").click();
    // Verify the Home page header is visible
    cy.get("[data-cy='home_header']").should("be.visible");
    cy.get("[data-cy='home_header']").should("contain.text", "Study Night");
  });
});
