
import LoginPage from '../pages/LoginPage';
import DirectoryPage from '../pages/DirectoryPage';

describe('OrangeHRM - Directory Test', () => {

  const loginawal = new LoginPage();
  const directory = new DirectoryPage();
  let directoryData;

  // Mengambil data pengujian
  before(() => {
    cy.fixture('directoryData').then((data) => {
      directoryData = data;
    });
  });

  // Login dan membuka Directory sebelum setiap test
  beforeEach(() => {
    loginawal.visit();
    loginawal.inputUsername('Admin');
    loginawal.inputPassword('admin123');
    loginawal.clickLogin();

    loginawal.verifyDashboard();

    directory.openDirectory();
    directory.verifyDirectoryPage();
  });

  // TC-DIR-001: Akses menu Directory
  it('TC-DIR-001 - Akses menu Directory', () => {

    directory.verifyDirectoryPage();

  });

  // TC-DIR-002: Search Employee berdasarkan nama Peter
  it('TC-DIR-002 - Search Employee berdasarkan nama', () => {

    cy.intercept('GET', '**/api/v2/directory/**').as('searchEmployee');

    directory.inputEmployeeName(directoryData.employee.validName);
    directory.clickSearch();

    cy.wait('@searchEmployee');

    directory.verifyEmployeeName(directoryData.employee.validName);

  });

  // TC-DIR-003: Search Employee dengan nama tidak tersedia
 it('TC-DIR-003 - Search Employee dengan nama tidak tersedia', () => {

  cy.intercept('GET', '**/api/v2/directory/employees*').as('searchEmployee');

  directory.inputEmployeeName(directoryData.employee.invalidName);
  directory.clickSearch();

  cy.wait('@searchEmployee').then((interception) => {

    expect(interception.response.statusCode).to.equal(200);

    expect(interception.response.body.data).to.have.length(0);

  });

  directory.verifyInvalidName();

});

  // TC-DIR-004: Filter berdasarkan Job Title
  it('TC-DIR-004 - Filter berdasarkan Job Title', () => {

    cy.intercept('GET', '**/api/v2/directory/**').as('filterEmployee');

    directory.selectJobTitle(directoryData.jobTitle);
    directory.clickSearch();

    cy.wait('@filterEmployee');

    directory.verifyDirectoryPage();

  });

  // TC-DIR-005: Filter berdasarkan Location
  it('TC-DIR-005 - Filter berdasarkan Location', () => {

    cy.intercept('GET', '**/api/v2/directory/**').as('filterLocation');

    directory.selectLocation(directoryData.location);
    directory.clickSearch();

    cy.wait('@filterLocation');

    directory.verifyDirectoryPage();

  });

  // TC-DIR-006: Search tanpa mengisi kriteria
  it('TC-DIR-006 - Search tanpa mengisi kriteria', () => {

    cy.intercept('GET', '**/api/v2/directory/**').as('searchAll');

    directory.clickSearch();

    cy.wait('@searchAll');

    cy.get('.orangehrm-directory-card')
      .should('exist');

  });

  // TC-DIR-007: Menampilkan detail Employee Card
  it('TC-DIR-007 - Menampilkan detail Employee Card', () => {

    cy.get('.orangehrm-directory-card')
      .first()
      .should('be.visible')
      .click();

    cy.get('.orangehrm-directory-card')
      .should('be.visible');

  });

  // TC-DIR-008: Reset hasil pencarian
  it('TC-DIR-008 - Reset hasil pencarian Directory', () => {

    directory.inputEmployeeName(directoryData.employee.validName);
    directory.clickSearch();

    directory.clickReset();

    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .should('have.value', '');

  });

});
