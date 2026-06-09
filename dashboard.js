/**
 * Dashboard Module
 * Handles dashboard statistics and charts
 */

let chart1, chart2, chart3;

document.addEventListener('DOMContentLoaded', () => {
    loadDashboardData();
});

async function loadDashboardData() {
    try {
        // Load stats
        const stats = await apiCall('/dashboard/stats');
        updateStatsCards(stats);
        
        // Load chart data
        const chartData = await apiCall('/dashboard/chart-data');
        initializeCharts(chartData);
    } catch (error) {
        showNotification('Failed to load dashboard data', 'error');
        console.error('Dashboard error:', error);
    }
}

function updateStatsCards(stats) {
    const totalCard = document.getElementById('totalParticipants');
    const activeCard = document.getElementById('activeParticipants');
    const inactiveCard = document.getElementById('inactiveParticipants');
    const newCard = document.getElementById('newThisMonth');
    
    if (totalCard) totalCard.textContent = stats.total_participants;
    if (activeCard) activeCard.textContent = stats.active_participants;
    if (inactiveCard) inactiveCard.textContent = stats.inactive_participants;
    if (newCard) newCard.textContent = stats.new_this_month;
}

function initializeCharts(data) {
    // Destroy existing charts if they exist
    if (chart1) chart1.destroy();
    if (chart2) chart2.destroy();
    if (chart3) chart3.destroy();
    
    // Chart 1: Line Chart - Participants Growth
    const ctx1 = document.getElementById('participantsTrendChart');
    if (ctx1) {
        const labels = data.participants_trend.map(d => d.month);
        const values = data.participants_trend.map(d => d.count);
        
        chart1 = new Chart(ctx1, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Participants Growth',
                    data: values,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#6366f1',
                    pointBorderColor: 'rgba(255, 255, 255, 0.3)',
                    pointBorderWidth: 2,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            color: '#e2e8f0',
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }
    
    // Chart 2: Doughnut Chart - Status Distribution
    const ctx2 = document.getElementById('statusDistributionChart');
    if (ctx2) {
        const labels = data.status_distribution.map(d => d.status);
        const values = data.status_distribution.map(d => d.count);
        
        chart2 = new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: [
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ],
                    borderColor: [
                        'rgba(16, 185, 129, 1)',
                        'rgba(239, 68, 68, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#e2e8f0',
                            font: { size: 12 },
                            padding: 15
                        }
                    }
                }
            }
        });
    }
    
    // Chart 3: Bar Chart - Weekly Performance
    const ctx3 = document.getElementById('performanceChart');
    if (ctx3) {
        const labels = data.performance_data.map(d => d.week);
        const values = data.performance_data.map(d => d.performance);
        
        chart3 = new Chart(ctx3, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Performance Score',
                    data: values,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(129, 140, 248, 0.8)',
                        'rgba(165, 180, 252, 0.8)',
                        'rgba(199, 210, 254, 0.8)'
                    ],
                    borderColor: '#6366f1',
                    borderWidth: 1,
                    borderRadius: 8
                }]
            },
            options: {
                indexAxis: 'x',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            color: '#e2e8f0',
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }
}
