import LoginPage from '../../support/pageObjects/LoginPage'
import users from '../../fixtures/users.json'

describe('Login Tests', () => {
    beforeEach(() => {
        LoginPage.visit()
    })

    it('Valid login', () => {
        LoginPage.login(users.validUser.username, users.validUser.password)
        cy.url().should('not.include', '/login')
    })

    it('Invalid login', () => {
        LoginPage.login(users.invalidUser.username, users.invalidUser.password)
        LoginPage.getErrorMessage().should('contain', 'Staff account not found')
    })

    it('Locked user login', () => {
        LoginPage.login(users.lockUser.username, users.lockUser.password)
        LoginPage.getErrorMessage().should('contain', 'Staff account is blocked')
    })
})
