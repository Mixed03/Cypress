class LoginPage {
    usernameInput = 'input[placeholder="Enter account name"]'
    passwordInput = 'input[placeholder="Enter password"]'
    loginButton = 'button[type="submit"]'
    errorMessage = '#swal2-html-container'

    visit() {
        cy.visit('http://172.16.4.40:5173/')
    }

    login(username, password) {
        cy.get(this.usernameInput).clear().type(username)
        cy.get(this.passwordInput).clear().type(password)
        cy.get(this.loginButton).click()
    }

    getErrorMessage() {
        return cy.get(this.errorMessage)
    }
}

export default new LoginPage()
