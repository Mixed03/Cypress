class CreateUser {
    elements = {
        manageSystemUserMenu: () => cy.contains('div.MuiListItemText-root', 'Manage system users'),
        systemUsersMenu: () => cy.contains('div.MuiListItemText-root', 'System users'),
        addSystemsUserButton: () => cy.contains('button', 'Add system user'),

        // Upload file (hidden input)
        uploadInput: () => cy.get('input[type="file"]'),

        // Form fields
        userIdInput: () => cy.get('input[placeholder="Enter information"]').eq(0),
        firstNameInput: () => cy.get('input[placeholder="Enter information"]').eq(1),
        lastNameInput: () => cy.get('input[placeholder="Enter information"]').eq(2),
        emailInput: () => cy.get('input[placeholder="Enter information"]').eq(3),
        phoneInput: () => cy.get('input[placeholder="Enter information"]').eq(4),
        birthDateInput: () => cy.get('input[name="birth_date"]'),

        // Dropdown
        positionSelect: () => cy.get('div[role="combobox"]'),  // dropdown wrapper
        positionOption: (text) => cy.contains('li', text),

        // Buttons
        // cancelButton: () => cy.contains('button', 'Cancel'),
        addUserButton: () => cy.contains('button', 'Add new user'),
        confirmButton: () => cy.contains('button', 'ຕົກລົງ'),
    }

    clickManageSystemUserMenu() {
        this.elements.manageSystemUserMenu()
            // .scrollIntoView()
            .click({ force: true })
    }

    clickSystemUsersMenu() {
        this.elements.systemUsersMenu()
            // .scrollIntoView()
            .click({ force: true })
    }

    clickAddSystemUserButton() {
        this.elements.addSystemsUserButton().click()
    }

    uploadProfileImage(filePath) {
        this.elements.uploadInput().selectFile(filePath, { force: true });
    }

    fillForm({ userId, firstName, lastName, email, phone, birthDate, position }) {
        this.elements.userIdInput().type(userId);
        this.elements.firstNameInput().type(firstName);
        this.elements.lastNameInput().type(lastName);
        this.elements.emailInput().type(email);
        this.elements.phoneInput().type(phone);
        this.elements.birthDateInput().type(birthDate);

        this.elements.positionSelect().click();
        this.elements.positionOption(position).click();
    }

    submit() {
        this.elements.addUserButton().click();
    }

    confirm() {
        this.elements.confirmButton().click()
    }
    // cancel() {
    //     this.elements.cancelButton().click();
    // }
}

export default new CreateUser()