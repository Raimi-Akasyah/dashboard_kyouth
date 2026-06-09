/**
 * Resume Bank Module
 * Loads Airtable records for the K-Youth Pepper Labs Resume Bank.
 */

let resumeBankRecords = [];

const resumeBankFieldOrder = [
    'Identification Card No.',
    'Mobile Phone No.',
    'Email address',
    'Section A - Eligibility Check',
    'Are you Malaysian Citizen',
    'Are you able to start immediately from April 2026?',
    'Please confirm that you\'ve not participated in an similar program',
    'Are you malaysian graduate (degree)',
    'Have you finished your studies?',
    'Are you currently unemployed?',
    'If yes, please satet the number of months',
    'Status',
    'Section B - Personal Information',
    'Gender',
    'Ethnicity',
    'Age',
    'Residential Address',
    'Residential City/Town',
    'Residential State',
    'Country',
    'Alternate Mobile Phone',
    'Emergency Contact Number',
    'What is the total Monthly income of your household',
    'are you willing to relocate?',
    'Are you willing to travel?',
    'how did you hear about us?',
    'Section C - Education',
    'What is the highest academic qualification?',
    'Field of study',
    'Others, please specify you field of study',
    'academic institution',
    'majo',
    'minor (if applicable)',
    'cgpa',
    'graduation year',
    'Section D - Employment Interest',
    'Industrial Areas of Interests',
    'others please specify',
    'Type of digital & technology roles',
    'types of AI roles',
    'ADditional skills',
    'others, please specify',
    'Section E - Resume and Others',
    'LinkedIn Porfile',
    'Section F - Additional Information',
    'Additional Supporting Portfolio',
    'Current Participation in youth affiliations',
    'supporting document for youth affiliation',
    'resume',
    'reason for not eligible',
    'reason for status',
    'Placement OJT name of Company',
    'Section G - Personal Declaration',
    'I fully undertstand the following',
    'Section H - Personal Data Protection Act',
    'Personal Protection Notice',
    'Full Name (PDPA)',
    'Identification Card No. (PDPA)',
    'Date/Time of Creation',
    'Record ID',
    'Pepperlabs Vacancy Announce',
    'Share new positions',
    'Jobs description',
    'email sent',
    'email attachment'
];

document.addEventListener('DOMContentLoaded', () => {
    setupResumeSearch();
    loadResumeBank();
});

function setupResumeSearch() {
    const searchInput = document.getElementById('resumeSearch');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const filtered = searchRecords(resumeBankRecords, searchInput.value || '');
            renderAirtableTable(filtered, 'resumeBankTableBody', 'No Resume Bank records found.', resumeBankFieldOrder);
        });
    }
}

async function loadResumeBank() {
    try {
        const response = await apiCall(`/airtable/records?table=${encodeURIComponent('K-Youth Pepper Labs - Resume Bank')}`);
        resumeBankRecords = Array.isArray(response.records) ? response.records : [];
        renderAirtableTable(resumeBankRecords, 'resumeBankTableBody', 'No Resume Bank records found.', resumeBankFieldOrder);
    } catch (error) {
        showNotification('Unable to load Resume Bank from Airtable', 'error');
        console.error('Resume Bank load error:', error);
        renderAirtableTable([], 'resumeBankTableBody', 'Unable to load Resume Bank data.', resumeBankFieldOrder);
    }
}
