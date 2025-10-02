describe(' Login Page', () => {
  beforeEach(() => {
    
  });

    it('Test-01 Should display the login page', () => {
        cy.visit('/');
        cy.wait(2000);
        cy.get(".login_logo").should('be.visible').and('contain', 'Swag Labs');  // Check page header
        cy.get('#user-name').should('be.visible').and('have.attr','placeholder','Username');  // Check if username input is visible and has correct placeholder
        cy.get('#password').should('be.visible').and('have.attr','placeholder','Password');  // Check if password input is visible and has correct placeholder
        cy.get('#login-button').should('be.visible').and('contain', 'Login');  // Check if login button is visible and has correct text
    });

    it('Test-02 Login without password', () => {
        
    });

    it('Test-03 Login with invalid password', () => {
        
    });

    it('Test-04 Login with valid credentials', () => {
        cy.visit('/');
        cy.get('#user-name').type('visual_user');
        cy.get('#password').type('secret_sauce');
        cy.get('#login-button').click();
        cy.wait(1000);
        cy.url().should('include', '/inventory.html');  // Verify that the URL is correct after login
        cy.get('#login-button').should('not.exist');  // Verify that the login button is no longer visible

    })

    it('Test-05 Logout from eshop', () => {
        
    });
});