describe('TestMu AI Sample Test', () => {
  it('Loads the playground page', () => {
    cy.visit('https://www.lambdatest.com/selenium-playground/');
    cy.contains('Selenium Playground').should('be.visible');
  });
});
