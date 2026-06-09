/**
 * Airtable frontend helper functions
 */

function normalizeCellValue(value) {
    if (value === null || value === undefined) return '';
    if (Array.isArray(value)) {
        if (value.length > 0 && typeof value[0] === 'object' && value[0] !== null && value[0].url) {
            return value.map(item => ({
                filename: item.filename || item.url,
                url: item.url,
                type: item.type || '',
                size: item.size || 0
            }));
        }
        return value.map(item => normalizeCellValue(item));
    }
    if (typeof value === 'object') {
        if (value.name) return value.name;
        if (value.email) return value.email;
        return JSON.stringify(value);
    }
    return value;
}

function valueToHtml(value) {
    if (value === null || value === undefined || value === '') return '<span style="color:var(--text-muted)">—</span>';

    if (Array.isArray(value)) {
        if (value.length === 0) return '<span style="color:var(--text-muted)">—</span>';
        if (typeof value[0] === 'object' && value[0] !== null && value[0].url) {
            return value.map(file => {
                const isPdf = (file.type || '').includes('pdf') || (file.url || '').toLowerCase().endsWith('.pdf');
                const label = file.filename || 'View file';
                return `<a href="${file.url}" target="_blank" rel="noreferrer" style="display:block; color: var(--accent-blue);">${isPdf ? '📄 ' : '📎 '}${label}</a>`;
            }).join('');
        }
        return value.map(item => valueToHtml(item)).join(', ');
    }

    if (typeof value === 'boolean') return value ? '✅' : '❌';

    return String(value).replace(/\n/g, '<br>');
}

function extractFieldNames(records, fieldOrder = null) {
    const fieldSet = new Set();
    records.forEach(record => {
        Object.keys(record).forEach(key => fieldSet.add(key));
    });

    if (fieldOrder && Array.isArray(fieldOrder) && fieldOrder.length > 0) {
        const orderedFields = [];
        const seen = new Set();
        fieldOrder.forEach(field => {
            if (typeof field !== 'string') return;
            if (fieldSet.has(field) && !seen.has(field)) {
                orderedFields.push(field);
                seen.add(field);
            }
        });

        const remaining = Array.from(fieldSet)
            .filter(k => k !== 'id' && !seen.has(k))
            .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));

        return ['id', ...orderedFields, ...remaining];
    }

    const fields = Array.from(fieldSet).filter(k => k !== 'id');
    fields.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    return ['id', ...fields];
}

function renderAirtableTable(records, tbodyId, noDataMessage = 'No records found.', fieldOrder = null) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) { console.error('tbody not found:', tbodyId); return; }

    const table = tbody.closest('table');
    if (!table) { console.error('table not found for tbody:', tbodyId); return; }

    const thead = table.querySelector('thead');

    if (!records || records.length === 0) {
        if (thead) thead.innerHTML = '';
        tbody.innerHTML = `<tr><td style="text-align:center; padding:40px; color:var(--text-muted);">${noDataMessage}</td></tr>`;
        return;
    }

    const fieldNames = extractFieldNames(records, fieldOrder);

    // Render headers
    if (thead) {
        thead.innerHTML = '';
        const headRow = document.createElement('tr');
        fieldNames.forEach(field => {
            const th = document.createElement('th');
            th.textContent = field === 'id' ? 'Record ID' : field;
            headRow.appendChild(th);
        });
        thead.appendChild(headRow);
    }

    // Render rows
    tbody.innerHTML = '';
    records.forEach(record => {
        const row = document.createElement('tr');
        fieldNames.forEach(field => {
            const td = document.createElement('td');
            td.innerHTML = valueToHtml(record[field]);
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
}

function searchRecords(records, term) {
    if (!term || !term.trim()) return records;
    const lower = term.toLowerCase();
    return records.filter(record =>
        Object.values(record).some(value => {
            if (Array.isArray(value)) return value.some(v => String(v).toLowerCase().includes(lower));
            return String(value).toLowerCase().includes(lower);
        })
    );
}