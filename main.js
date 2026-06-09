/**
 * Main JavaScript File
 * Handles common functionality across all pages
 */

const API_BASE = '/api';

// ============ UTILITY FUNCTIONS ============

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <p>${message}</p>
        <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? 'rgba(16, 185, 129, 0.2)' : type === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.2)'};
        border: 1px solid ${type === 'success' ? 'rgba(16, 185, 129, 0.5)' : type === 'error' ? 'rgba(239, 68, 68, 0.5)' : 'rgba(99, 102, 241, 0.5)'};
        color: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        border-radius: 8px;
        backdrop-filter: blur(10px);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        font-size: 20px;
        padding: 0 0 0 15px;
    `;
    
    closeBtn.addEventListener('click', () => notification.remove());
    
    setTimeout(() => notification.remove(), 4000);
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const href = link.getAttribute('href');
            if (href && href !== '#') {
                window.location.href = href;
            }
        });
    });
    
    // Set active based on current page
    const currentPage = window.location.pathname;
    navLinks.forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href !== '' && href !== '#' && href.includes(currentPage)) {
            link.classList.add('active');
        }
    });
}

// ============ MODAL FUNCTIONS ============

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
        
        const closeBtn = e.target.closest('.modal-close');
        if (closeBtn) {
            const modal = closeBtn.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        }
    });
    
    setupNavigation();
});

// ============ API FUNCTIONS ============

async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
        }
    };
    
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// ============ INITIALIZATION ============

window.addEventListener('load', () => {
    // No login/auth guard; allow direct access to dashboard pages.
});
