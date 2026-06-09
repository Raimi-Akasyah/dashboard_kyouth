/**
 * Cohort Records Module
 * Loads Airtable records for the selected cohort.
 */

let cohortRecords = [];

const cohortFieldOrder = [
    'Full Name (as per Identification Card)',
    'Mobile Phone No.',
    'Placement OJT Name of Company',
    'Email address',
    'Identification Card No.',
    'Are you currently unemployed?',
    'If Yes, please state the number of months.',
    'Age',
    'Alternate Mobile Phone',
    'Please upload your latest resume',
    'Please state your LinkedIn profile',
    'Identification Card No. (PDPA)',
    'Start Date (Classroom/Bootcamp)',
    'Position',
    '[C12] Notify Cohort 1 and 2 about Bi-Weekly AI Capstone Project',
    'Offer Letter Status',
    'Khazanah Reporting'
];

document.addEventListener('DOMContentLoaded', () => {
    setupCohortSelection();
    loadCohortRecords();
});

function setupCohortSelection() {
    const cohortSelect = document.getElementById('cohortSelect');
    if (cohortSelect) {
        cohortSelect.addEventListener('change', loadCohortRecords);
    }
}

async function loadCohortRecords() {
    const cohortSelect = document.getElementById('cohortSelect');
    const cohort = cohortSelect?.value || '1';
    const tableName = `K-Youth - Cohort ${cohort}`;

    try {
        const response = await apiCall(`/airtable/records?table=${encodeURIComponent(tableName)}`);
        cohortRecords = Array.isArray(response.records) ? response.records : [];
        renderAirtableTable(cohortRecords, 'khazanahTableBody', `No records found for Cohort ${cohort}.`, cohortFieldOrder);
    } catch (error) {
        showNotification('Unable to load cohort records from Airtable', 'error');
        console.error('Cohort records load error:', error);
        renderAirtableTable([], 'khazanahTableBody', `Unable to load records for Cohort ${cohort}.`, cohortFieldOrder);
    }
}
