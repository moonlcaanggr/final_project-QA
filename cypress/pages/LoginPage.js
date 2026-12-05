
class LoginPage {


  visit() {
    cy.visit('/web/index.php/auth/login');
  }

  // Selector username
  get username() {
    return cy.get('input[name="username"]');
  }

  // Selector password
  get password() {
    return cy.get('input[name="password"]');
  }

  // Mengisi username
  inputUsername(value) {
    this.username.clear().type(value);
  }

  // Mengisi password
  inputPassword(value) {
    this.password.clear().type(value);
  }

  // Klik tombol Login
  clickLogin() {
    cy.get('button[type="submit"]').click();
  }

  // Klik Forgot Password
  clickForgotPassword() {
    cy.contains('Forgot your password?').click();
  }

  // Klik Cancel
  clickCancel() {
    cy.contains('button', 'Cancel').click();
  }

  // Assertion login berhasil
  verifyDashboard() {
    cy.url().should('include', '/dashboard');
  }

  // Assertion credential salah
  verifyInvalidCredentials() {
    cy.contains('Invalid credentials').should('be.visible');
  }

  // Assertion pesan wajib diisi
  verifyRequiredMessage() {
    cy.contains('Required').should('be.visible');
  }

  // Assertion halaman Reset Password
  verifyResetPasswordPage() {
    cy.contains('Reset Password').should('be.visible');
  }

  // Assertion kembali ke halaman Login
  verifyLoginPage() {
    cy.url().should('include', '/auth/login');
  }

  visit() {
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.visit('/web/index.php/auth/login');
  }
}

export default LoginPage;