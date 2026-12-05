
import LoginPage from '../pages/LoginPage';

describe('OrangeHRM - Login Test', () => {

  const loginawal = new LoginPage();
  let loginData;


  before(() => {
    cy.fixture('loginData').then((data) => {
      loginData = data;
    });
  });

  beforeEach(() => {
    loginawal.visit();
  });


  it('TC-LGN-001 - Login dengan username dan password benar', () => {

    cy.intercept('POST', '**/auth/validate').as('loginRequest');

    loginawal.inputUsername(loginData.validUser.username);
    loginawal.inputPassword(loginData.validUser.password);
    loginawal.clickLogin();

    cy.wait('@loginRequest')
      .its('request.body')
      .should('exist');

    loginawal.verifyDashboard();

  });


  it('TC-LGN-002 - Login dengan username salah', () => {

    cy.intercept('POST', '**/auth/validate').as('loginRequest');

    loginawal.inputUsername(loginData.invalidUser.username);
    loginawal.inputPassword(loginData.invalidUser.password);
    loginawal.clickLogin();

    cy.wait('@loginRequest')
      .its('request.body')
      .should('exist');

    loginawal.verifyInvalidCredentials();

  });


  it('TC-LGN-003 - Login dengan password salah', () => {

    cy.intercept('POST', '**/auth/validate').as('loginRequest');

    loginawal.inputUsername(loginData.wrongPassword.username);
    loginawal.inputPassword(loginData.wrongPassword.password);
    loginawal.clickLogin();

    cy.wait('@loginRequest')
      .its('request.body')
      .should('exist');

    loginawal.verifyInvalidCredentials();

  });

 
  it('TC-LGN-004 - Login tanpa username', () => {

    loginawal.inputPassword(loginData.validUser.password);
    loginawal.clickLogin();

    loginawal.verifyRequiredMessage();

  });


  it('TC-LGN-005 - Login tanpa password', () => {

    loginawal.inputUsername(loginData.validUser.username);
    loginawal.clickLogin();

    loginawal.verifyRequiredMessage();

  });


  it('TC-LGN-006 - Login tanpa username dan password', () => {

    loginawal.clickLogin();

    cy.get('input[name="username"]').should('have.value', '');
    cy.get('input[name="password"]').should('have.value', '');

    loginawal.verifyRequiredMessage();

  });

 
  it('TC-LGN-007 - Login dengan password case-sensitive', () => {

    cy.intercept('POST', '**/auth/validate').as('loginRequest');

    loginawal.inputUsername(loginData.caseSensitivePassword.username);
    loginawal.inputPassword(loginData.caseSensitivePassword.password);
    loginawal.clickLogin();

    cy.wait('@loginRequest')
      .its('request.body')
      .should('exist');

    loginawal.verifyInvalidCredentials();

  });
  

  it('TC-LGN-008 - Membatalkan proses Reset Password', () => {

    loginawal.clickForgotPassword();

    loginawal.verifyResetPasswordPage();

    loginawal.clickCancel();

    loginawal.verifyLoginPage();

  });

});

