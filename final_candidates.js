/**
 * Final Candidate View Module
 * Loads Airtable records for the final candidate view.
 */

let finalCandidateRecords = [];

const finalCandidatesFieldOrder = [
    'Full Name (as per Identification Card)',
    'Offer Letter Status',
    'Gender',
    'Email Address',
    'Bootcamp Mode',
    'Mobile Phone No.',
    'Placement OJT Name of Company',
    'Field of Study',
    'Major',
    'Identification Card No.',
    'If Yes, please state the number of months (unemployed)',
    'Age',
    'Residential State',
    'Ethnicity',
    'Graduation Year',
    'Highest Academic Qualification',
    'LinkedIn Profile',
    'Academic Institution',
    'Position',
    'Resume (attachment)',
    'Cohort',
    'Start Date (Classroom/Bootcamp)',
    'Start Date (OJT)',
    'OJT Host Company Location',
    'CGPA',
    'Total Monthly Household Income',
    'Emergency Contact Number',
    'Emergency Contact Name',
    'Person With Disability (PWD) Card?',
    'Parent serving/served in Malaysian Armed Forces?',
    'Alternate Mobile Phone'
];

document.addEventListener('DOMContentLoaded', () => {
    setupFinalCandidateSearch();
    loadFinalCandidateView();
});

function setupFinalCandidateSearch() {
    const searchInput = document.getElementById('finalCandidateSearch');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const filtered = searchRecords(finalCandidateRecords, searchInput.value || '');
            renderAirtableTable(filtered, 'finalCandidatesTableBody', 'No final candidate records found.', finalCandidatesFieldOrder);
        });
    }
}

async function loadFinalCandidateView() {
    try {
        const response = await apiCall(`/airtable/records?table=${encodeURIComponent('K-Youth Pepper Labs - Final Candidate View')}`);
        finalCandidateRecords = Array.isArray(response.records) ? response.records : [];
        renderAirtableTable(finalCandidateRecords, 'finalCandidatesTableBody', 'No final candidate records found.', finalCandidatesFieldOrder);
    } catch (error) {
        showNotification('Unable to load Final Candidate View from Airtable', 'error');
        console.error('Final Candidate View load error:', error);
        renderAirtableTable([], 'finalCandidatesTableBody', 'Unable to load Final Candidate View data.', finalCandidatesFieldOrder);
    }
}
