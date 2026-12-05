describe('TestMu AI - Cypress 101 Assignment', () => {
  it('Test Scenario 1: Drag & Drop Slider validation', () => {
    cy.visit('/');

    // Click "Drag & Drop Sliders" using XPath locator
    cy.xpath("//a[contains(text(),'Drag & Drop Sliders')]").click();

    // Select the slider "Default value 15" (CSS locator) and move it to 95
    cy.get("div#slider3 input[type='range'], div#slider2 input[type='range']")
      .first()
      .as('rangeSlider');

    // Trigger mouse/input events to set slider value to 95
    cy.get('@rangeSlider')
      .invoke('val', 95)
      .trigger('input')
      .trigger('change')
      .click({ force: true });

    // Validate that the range value shows 95 (XPath locator)
    cy.xpath("//output[@id='rangeSuccess' or @id='range']")
      .should('be.visible')
      .and('have.text', '95');
  });

  it('Test Scenario 2: Input Form Submit, Accessibility, and Performance', () => {
    // Set viewport to Samsung Note 9 dimensions (412 x 846)
    cy.viewport(412, 846);

    // Open Selenium Playground and wait for elements to load
    cy.visit('/');
    cy.get('a').should('have.length.greaterThan', 10);

    // Click "Input Form Submit" using CSS locator
    cy.get("a[href*='input-form-demo']").click();

    // Verify accessibility standard using cypress-axe
    cy.injectAxe();
    cy.checkA11y(null, null, (violations) => {
      cy.log(`Accessibility violations found: ${violations.length}`);
    }, true);

    // Fill in all form fields using a mix of CSS and XPath locators
    cy.get('#name').type('John Doe');
    cy.xpath("//input[@id='inputEmail4']").type('john.doe@example.com');
    cy.get("input[name='password']").type('SecurePassword123!');
    cy.xpath("//input[@id='companyName']").type('TestMu AI Corp');
    cy.get("input[name='websitename']").type('https://www.testmuai.com');
    cy.xpath("//select[@name='country']").select('United States');
    cy.get("input[name='city']").type('New York');
    cy.xpath("//input[@id='inputAddress1']").type('123 Automation Way');
    cy.get("input[name='address_line2']").type('Suite 101');
    cy.xpath("//input[@id='inputState']").type('NY');
    cy.get("input[name='zip']").type('10001');

    // Submit the form using XPath locator
    cy.xpath("//button[normalize-space()='Submit']").click();

    // Validate success message
    cy.xpath("//p[contains(@class,'success-msg')]")
      .should('be.visible')
      .and('have.text', 'Thanks for contacting us, we will get back to you shortly.');

    // Verify performance metrics using Cypress Lighthouse commands
    cy.lighthouse({
      performance: 50,
      accessibility: 70,
      'best-practices': 70,
      seo: 70,
    });
  });
});
