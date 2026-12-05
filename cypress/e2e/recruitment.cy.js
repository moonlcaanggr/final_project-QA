
import LoginPage from '../pages/LoginPage';
import RecruitmentPage from '../pages/RecruitmentPage';

describe('OrangeHRM - Recruitment Test', () => {

  const loginawal = new LoginPage();
  const recruitment = new RecruitmentPage();

  let recruitmentData;

  before(() => {
    cy.fixture('recruitmentData').then((data) => {
      recruitmentData = data;
    });
  });

  beforeEach(() => {
    loginawal.visit();
    loginawal.inputUsername(recruitmentData.login.username);
    loginawal.inputPassword(recruitmentData.login.password);
    loginawal.clickLogin();
    loginawal.verifyDashboard();

    recruitment.openRecruitment();
    recruitment.verifyRecruitmentPage();
  });

  // TC-REC-001
  it('TC-REC-001 - Akses menu Recruitment', () => {
    recruitment.verifyRecruitmentPage();
  });

  // TC-REC-002
  it('TC-REC-002 - Add New Vacancy', () => {
    recruitment.openVacancies();
    recruitment.clickAddVacancy();

    recruitment.inputVacancyName(recruitmentData.vacancy.name);
    recruitment.selectJobTitle(recruitmentData.vacancy.jobTitle);
    recruitment.selectHiringManager(recruitmentData.vacancy.hiringManager);

    recruitment.clickSave();

  });

  // TC-REC-003
  it('TC-REC-003 - Add Candidate dengan Mandatory Fields Kosong', () => {
    recruitment.openCandidates();
    recruitment.clickAdd();

    recruitment.clickSave();
    recruitment.verifyRequiredMessage();
  });

  // TC-REC-004
  it('TC-REC-004 - Add Candidate dengan Data Valid', () => {
    recruitment.openCandidates();
    recruitment.clickAdd();

    recruitment.inputFirstName(recruitmentData.candidate.firstName);
    recruitment.inputLastName(recruitmentData.candidate.lastName);
    recruitment.selectVacancy(recruitmentData.candidate.vacancy);
    recruitment.inputEmail(recruitmentData.candidate.email);

    recruitment.clickSave();
    recruitment.verifySuccessfullySaved();
  });

  // TC-REC-005
  it('TC-REC-005 - Search Candidate', () => {
    recruitment.openCandidates();

    recruitment.searchCandidate(recruitmentData.candidate.searchName);
    recruitment.clickSearch();

    recruitment.verifyCandidate(recruitmentData.candidate.fullName);
  });

  // TC-REC-006
  it('TC-REC-006 - Shortlist Candidate', () => {
    recruitment.openCandidates();

    recruitment.searchCandidate(recruitmentData.candidate.fullName);
    recruitment.clickSearch();

    recruitment.verifyCandidate(recruitmentData.candidate.fullName);
    recruitment.openCandidate(recruitmentData.candidate.fullName);

    recruitment.clickShortlist();
    recruitment.clickSave();

    recruitment.verifySuccessfullyUpdated();
  });

  // TC-REC-007
  it('TC-REC-007 - Reject Candidate', () => {
    recruitment.openCandidates();

    recruitment.searchCandidate(recruitmentData.candidate.fullName);
    recruitment.clickSearch();

    recruitment.verifyCandidate(recruitmentData.candidate.fullName);
    recruitment.openCandidate(recruitmentData.candidate.fullName);

    recruitment.clickReject();
    recruitment.clickSave();

    recruitment.verifySuccessfullyUpdated();
  });

  // TC-REC-008
  it('TC-REC-008 - Delete Candidate', () => {
    recruitment.openCandidates();

    recruitment.searchCandidate(recruitmentData.candidate.fullName);
    recruitment.clickSearch();

    recruitment.verifyCandidate(recruitmentData.candidate.fullName);

    recruitment.clickDeleteButtonByIndex();
    recruitment.confirmDelete();

    recruitment.verifySuccessfullyDeleted();
  });

});
