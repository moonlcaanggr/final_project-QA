
class DirectoryPage {

  // Membuka menu Directory
  openDirectory() {
    cy.contains('.oxd-main-menu-item', 'Directory').click();
  }

  // Memastikan halaman Directory tampil
  verifyDirectoryPage() {
    cy.contains('Directory').should('be.visible');
  }

  // Mengisi nama Employee
  inputEmployeeName(name) {
    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .clear()
      .type(name);
  }

  // Memilih Job Title
  selectJobTitle(jobTitle) {
    cy.contains('label', 'Job Title')
      .parents('.oxd-input-group')
      .find('.oxd-select-text')
      .click();

    cy.contains('.oxd-select-option', jobTitle).click();
  }

  // Memilih Location
  selectLocation(location) {
    cy.contains('label', 'Location')
      .parents('.oxd-input-group')
      .find('.oxd-select-text')
      .click();

    cy.contains('.oxd-select-option', location).click();
  }

  // Klik Search
  clickSearch() {
    cy.contains('button', 'Search').click();
  }

  // Klik Reset
  clickReset() {
    cy.contains('button', 'Reset').click();
  }

  // Memastikan nama Employee tampil
  verifyEmployeeName(name) {
    cy.contains(name).should('be.visible');
  }

// Memastikan pesan Invalid tampil ketika nama Employee tidak tersedia
verifyInvalidName() {
  cy.get('.oxd-input-field-error-message')
    .should('be.visible')
    .and('contain.text', 'Invalid');
}

  // Memastikan Employee Card tampil
  verifyEmployeeCard() {
    cy.get('.orangehrm-directory-card')
      .should('be.visible');
  }

}

export default DirectoryPage;
