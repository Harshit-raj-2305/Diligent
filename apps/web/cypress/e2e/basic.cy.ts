describe("E2E - Browse and checkout", () => {
  it("browses products and adds to cart", () => {
    cy.visit("/");
    cy.contains("Products");
    // Card exists
    cy.get("a").first().click();
    cy.contains("Add to Cart").click();
    cy.contains("Cart").click();
    cy.contains("Proceed to Checkout").click();
    cy.contains("Checkout");
  });
});


