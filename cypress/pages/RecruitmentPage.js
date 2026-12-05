
class RecruitmentPage {

  // MENU RECRUITMENT
  openRecruitment() {
    cy.contains('.oxd-main-menu-item', 'Recruitment').click();
  }

  verifyRecruitmentPage() {
    cy.contains('Recruitment').should('be.visible');
  }

  openCandidates() {
    cy.contains('.oxd-topbar-body-nav-tab-item', 'Candidates').click();
  }

  openVacancies() {
    cy.contains('.oxd-topbar-body-nav-tab-item', 'Vacancies').click();
  }

  // VACANCY
  clickAddVacancy() {
    cy.contains('button', 'Add').click();
  }

  inputVacancyName(name) {
    cy.contains('label', 'Vacancy Name')
      .parents('.oxd-input-group')
      .find('input')
      .clear()
      .type(name);
  }

  selectJobTitle(jobTitle) {
  cy.contains('label', 'Job Title')
    .parents('.oxd-input-group')
    .find('.oxd-select-text')
    .click();

  cy.contains('.oxd-select-option', jobTitle, { timeout: 15000 })
    .scrollIntoView()
    .click();
  }

  selectHiringManager(managerName) {
    cy.contains('label', 'Hiring Manager')
      .parents('.oxd-input-group')
      .find('input')
      .clear()
      .type(managerName);

    cy.get('.oxd-autocomplete-option')
      .contains(managerName)
      .click();
  }

  // CANDIDATE
  clickAdd() {
    cy.contains('button', 'Add').click();
  }

  inputFirstName(firstName) {
    cy.get('input[name="firstName"]')
      .clear()
      .type(firstName);
  }

  inputLastName(lastName) {
    cy.get('input[name="lastName"]')
      .clear()
      .type(lastName);
  }


  selectVacancy(vacancy) {
  cy.contains('label', 'Vacancy')
    .parents('.oxd-input-group')
    .find('.oxd-select-text')
    .click();

  cy.contains('.oxd-select-option', vacancy, { timeout: 15000 }).click();
}

  successfullySavedVacancy() {
  cy.contains('Edit Vacancy', { timeout: 15000 }).should('be.visible');
  }

  inputEmail(email) {
    cy.contains('label', 'Email')
      .parents('.oxd-input-group')
      .find('input')
      .clear()
      .type(email);
  }

  searchCandidate(name) {
    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .clear()
      .type(name);
  }

  clickSearch() {
    cy.contains('button', 'Search').click();
  }

  verifyCandidate(name) {
    cy.contains(name).should('be.visible');
  }

 openCandidate(name) {
  cy.contains(name, { timeout: 15000 }).should('be.visible');

  // klik ikon mata di baris pertama
  cy.get("button[type='button']").eq(5).click();
  }

  // SHORTLIST
  clickShortlist() {
   cy.contains('Application Stage', { timeout: 15000 }).should('be.visible');
  cy.contains('button', 'Shortlist', { timeout: 15000 }).click();
  }

  // REJECT
  clickReject() {
    cy.contains('button', 'Reject').click();
  }

  // DELETE
  clickDeleteButtonByIndex() {
    cy.get("button[type='button']").eq(6).click();
  }

  confirmDelete() {
    cy.contains('button', 'Yes, Delete').click();
  }

  // GENERAL ACTION
  clickSave() {
    cy.contains('button', 'Save').click();
  }

  // ASSERTION
  verifySuccessfullySaved() {
  cy.get('.oxd-toast-content-text', { timeout: 10000 })
    .should('contain.text', 'Successfully Saved');
}

  verifySuccessfullyUpdated() {
    cy.contains('Successfully Updated').should('be.visible');
  }

  verifySuccessfullyDeleted() {
    cy.contains('Successfully Deleted').should('be.visible');
  }

  verifyRequiredMessage() {
    cy.get('.oxd-input-field-error-message')
      .should('be.visible')
      .and('contain.text', 'Required');
  }

}

export default RecruitmentPage;
