/**
 * Talent Bank Module
 */

let talentBankRecords = [];

const talentBankFieldOrder = [
    'Full Name (as per Identification Card)',
    'Identification Card No.',
    'Email address',
    'Are you a Malaysian graduate from a recognised tertiary education institution with Degree qualification?',
    'Residential Address (Permanent home address)',
    'Is your permanent address the same as your current location?',
    'If not, please provide your current address:',
    'Current City/ Town',
    'Residential State',
    'What is the highest academic qualification you have achieved from a recognised tertiary higher education institution?',
    'Ethnicity',
    'If you click on Others, please specify your ethnicity:',
    'Field of Study',
    'If you click on Others, please specify your field of study :',
    'Industrial Areas of Interests',
    'If you click on Others, please specify your industrial Area of Interest',
    'Academic Institution',
    'Graduation Year',
    'Please upload your latest resume :',
    'Please state your LinkedIn profile :',
    'Date Filled',
    'Major',
    'Minor (If Applicable)',
    'Are you willing to relocate?',
    'Are you willing to travel?',
    'Type of Digital & Technology Roles in Artificial Intelligence (AI) that you are looking for',
    'If you click on Others, please specify Type of Digital & Technology Roles that you are looking for',
    'Additional Skills:',
    'If you choose Others, please list your additional skills',
    'Current participation in youth affiliations',
    'If you choose Others, please list your Participation in Youth Affiliation',
    'Supporting Document for Youth Affiliation',
    'Additional Supporting Portfolio'
];

async function loadTalentBank() {
    const tbody = document.getElementById('participantsTableBody');
    if (tbody) {
        tbody.innerHTML = `<tr><td colspan="15" style="text-align:center; padding:40px; color:var(--text-muted);">Loading Talent Bank records...</td></tr>`;
    }

    try {
        const url = '/api/airtable/records?table=' + encodeURIComponent('Talent Bank for K-Youth Pepper Labs') + '&max=10000';
        console.log('Fetching:', url);

        const response = await fetch(url);
        console.log('Response status:', response.status);

        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }

        const data = await response.json();
        console.log('Records received:', data.records ? data.records.length : 0);

        talentBankRecords = Array.isArray(data.records) ? data.records : [];

        if (talentBankRecords.length === 0) {
            console.warn('No records returned from API');
        }

        renderAirtableTable(talentBankRecords, 'participantsTableBody', 'No Talent Bank records found.', talentBankFieldOrder);
    } catch (error) {
        console.error('Talent Bank load error:', error);
        const tbody = document.getElementById('participantsTableBody');
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="15" style="text-align:center; padding:40px; color:#ef4444;">Error loading data: ${error.message}</td></tr>`;
        }
    }
}

function setupTalentBankSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const filtered = searchRecords(talentBankRecords, searchInput.value);
            renderAirtableTable(filtered, 'participantsTableBody', 'No matching records found.', talentBankFieldOrder);
        });
    }

    const previewBtn = document.getElementById('previewJsonBtn');
    if (previewBtn) {
        previewBtn.addEventListener('click', () => {
            const previewEl = document.getElementById('jsonPreview');
            if (!previewEl) return;
            const isVisible = previewEl.style.display !== 'none';
            if (isVisible) {
                previewEl.style.display = 'none';
                return;
            }
            previewEl.style.display = 'block';
            previewEl.textContent = JSON.stringify(talentBankRecords.slice(0, 10), null, 2);
        });
    }

    const reloadBtn = document.getElementById('reloadTalentBtn');
    if (reloadBtn) {
        reloadBtn.addEventListener('click', loadTalentBank);
    }
}

function init() {
    setupTalentBankSearch();
    loadTalentBank();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}