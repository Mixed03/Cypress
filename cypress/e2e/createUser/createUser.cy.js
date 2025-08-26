import CreateUser from "../../support/pageObjects/CreateUser"
import LoginPage from "../../support/pageObjects/LoginPage"
import users from '../../fixtures/users.json';
import createUserData from '../../fixtures/createUser.json';

describe('Create User', () => {
    beforeEach(() => {
        LoginPage.visit()
        LoginPage.login(users.validUser.username, users.validUser.password)
    })

    // it('should create a user from fixture file', () => {
    //     const user = createUserData.newUserFixture;

    //     CreateUser.clickManageSystemUserMenu()
    //     CreateUser.clickSystemUsersMenu()
    //     CreateUser.clickAddSystemUserButton()

    //     // Decide if using fixture or device path
    //     if (user.useFixture) {
    //         CreateUser.uploadProfileImage(`cypress/fixtures/${user.profileImage}`);
    //     } else {
    //         CreateUser.uploadProfileImage(user.profileImage);
    //     }

    //     CreateUser.fillForm(user);
    //     CreateUser.submit();

    //     cy.contains('User created successfully').should('be.visible');
    // })

    it('should create a user from local device path', () => {
        const user = createUserData.newUserDevice;

        CreateUser.clickManageSystemUserMenu()
        CreateUser.clickSystemUsersMenu()
        CreateUser.clickAddSystemUserButton()

        if (user.useFixture) {
            CreateUser.uploadProfileImage(`cypress/fixtures/${user.profileImage}`);
        }

        CreateUser.fillForm(user);
        CreateUser.submit();
        CreateUser.confirm();

        cy.contains('ສ້າງບັນຊີສຳເລັດ ກະລຸນາລໍຖ້າການອະນຸມັດ').should('be.visible');
    })
})
