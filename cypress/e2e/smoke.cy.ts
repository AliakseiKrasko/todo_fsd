describe('smoke', () => {
    it('opens home page', () => {
        cy.visit('/')
        cy.findByRole('link', { name: /войти/i }).should('exist')
    })
})