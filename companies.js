/**
 * Companies module
 * Placeholder listing for company records and filtering
 */

const sampleCompanies = [
    {
        id: 1,
        name: 'NextGen Youth',
        normalized_name: 'nextgen-youth',
        company_type: 'Partner',
        activation_status: 'Active',
        khazanah_approved: true,
        positions: 5,
        placements: 3,
        offers: 2,
        related_candidates: ['John Doe', 'Mira Lim'],
        pic_name: 'Asha Rahman',
        pic_email: 'asha@nextgen.org',
        pic_phone: '+60123456789',
        follow_up_status: 'Pending',
        last_follow_up: '2026-05-12',
        remarks: 'Interested in more interns.'
    },
    {
        id: 2,
        name: 'FutureBridge Labs',
        normalized_name: 'futurebridge-labs',
        company_type: 'Sponsor',
        activation_status: 'Active',
        khazanah_approved: false,
        positions: 3,
        placements: 1,
        offers: 1,
        related_candidates: ['Jane Smith'],
        pic_name: 'Ravi Kumar',
        pic_email: 'ravi@futurebridge.com',
        pic_phone: '+60129876543',
        follow_up_status: 'Completed',
        last_follow_up: '2026-04-02',
        remarks: ''
    }
];

function renderCompanies(companies) {
    const tbody = document.getElementById('companiesTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (companies.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="17" style="text-align: center; padding: 40px;">
                    <p style="color: var(--text-muted);">No companies found</p>
                </td>
            </tr>
        `;
        return;
    }

    companies.forEach(company => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${company.id}</td>
            <td>${company.name}</td>
            <td>${company.normalized_name || ''}</td>
            <td>${company.company_type || ''}</td>
            <td>${company.activation_status || ''}</td>
            <td>${company.khazanah_approved ? 'Yes' : 'No'}</td>
            <td>${company.positions || 0}</td>
            <td>${company.placements || 0}</td>
            <td>${company.offers || 0}</td>
            <td>${(company.related_candidates || []).join(', ')}</td>
            <td>${company.pic_name || ''}</td>
            <td>${company.pic_email || ''}</td>
            <td>${company.pic_phone || ''}</td>
            <td>${company.follow_up_status || ''}</td>
            <td>${company.last_follow_up || ''}</td>
            <td>${company.remarks || ''}</td>
            <td><button class="btn btn-sm">View</button></td>
        `;
        tbody.appendChild(row);
    });
}

function setupCompanyPage() {
    renderCompanies(sampleCompanies);

    const searchInput = document.getElementById('companySearch');
    const typeFilter = document.getElementById('companyStatusFilter');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            filterCompanies();
        });
    }

    if (typeFilter) {
        typeFilter.addEventListener('change', () => {
            filterCompanies();
        });
    }
}

function filterCompanies() {
    const searchTerm = document.getElementById('companySearch')?.value.toLowerCase() || '';
    const type = document.getElementById('companyStatusFilter')?.value || '';

    const filtered = sampleCompanies.filter(company => {
        const matchesSearch = company.name.toLowerCase().includes(searchTerm) || (company.normalized_name || '').toLowerCase().includes(searchTerm);
        const matchesType = !type || company.company_type === type;
        return matchesSearch && matchesType;
    });

    renderCompanies(filtered);
}

document.addEventListener('DOMContentLoaded', setupCompanyPage);
