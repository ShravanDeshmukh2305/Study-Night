// End-to-End tests for form behavior
// Tests both the Create Set Form and the Add Card Form
// Covers happy path (valid input) and unhappy path (empty input)

describe("Create Set Form", () => {
  beforeEach(() => {
    // Navigate to the Card Sets page before each test
    cy.visit("http://localhost:1234");
    cy.get("[data-cy='nav_cardset']").click();
  });

  // Happy path: valid input creates a new card set
  it("should create a new card set when a valid title is submitted", () => {
    // Toggle the form into view
    cy.get("[data-cy='toggle_form']").click();
    // Type a valid title into the input
    cy.get("[data-cy='set_form'] input[name='titleInput']").type("My New Set");
    // Submit the form
    cy.get("[data-cy='set_form'] input[type='submit']").click();
    // The new set title should appear in the list
    cy.contains("My New Set").should("be.visible");
  });

  // Unhappy path: empty title shows an error
  it("should show an error when an empty title is submitted", () => {
    cy.get("[data-cy='toggle_form']").click();
    // Leave the input empty and submit
    cy.get("[data-cy='set_form'] input[type='submit']").click();
    // Error message should appear
    cy.get(".error").should("be.visible");
    cy.get(".error").should("contain.text", "TITLE CANNOT BE EMPTY");
  });
});

describe("Add Card Form", () => {
  beforeEach(() => {
    // Navigate to a card set page before each test
    cy.visit("http://localhost:1234");
    cy.get("[data-cy='nav_cardset']").click();
    // Click on the first card set (data-cy is the set id = 1)
    cy.get("[data-cy='1']").click();
  });

  // Happy path: valid term and description creates a new card
  it("should create a new card when valid term and description are submitted", () => {
    // Toggle the add card form into view
    cy.get("[data-cy='toggle_form']").click();
    cy.get("[data-cy='card_form'] input[name='termInput']").type("New Term");
    cy.get("[data-cy='card_form'] input[name='descriptionInput']").type("New Description");
    cy.get("[data-cy='card_form'] input[type='submit']").click();
    // After submit, the new card should render with the term visible
    cy.contains("New Term").should("be.visible");
  });

  // Unhappy path: empty term shows error
  it("should show an error when term is empty", () => {
    cy.get("[data-cy='toggle_form']").click();
    cy.get("[data-cy='card_form'] input[name='descriptionInput']").type("Some Description");
    cy.get("[data-cy='card_form'] input[type='submit']").click();
    cy.get(".error").should("be.visible");
    cy.get(".error").should("contain.text", "TERM CANNOT BE EMPTY");
  });

  // Unhappy path: empty description shows error
  it("should show an error when description is empty", () => {
    cy.get("[data-cy='toggle_form']").click();
    cy.get("[data-cy='card_form'] input[name='termInput']").type("Some Term");
    cy.get("[data-cy='card_form'] input[type='submit']").click();
    cy.get(".error").should("be.visible");
    cy.get(".error").should("contain.text", "DESCRIPTION CANNOT BE EMPTY");
  });

  // Unhappy path: both fields empty shows error
  it("should show an error when both term and description are empty", () => {
    cy.get("[data-cy='toggle_form']").click();
    cy.get("[data-cy='card_form'] input[type='submit']").click();
    cy.get(".error").should("be.visible");
    cy.get(".error").should("contain.text", "TERM AND DESCRIPTION CANNOT BE EMPTY");
  });
});
