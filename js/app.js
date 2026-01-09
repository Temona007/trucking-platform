// Main Application JavaScript

// Initialize dashboard on load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('total-clients')) {
        initializeDashboard();
    }
});

function initializeDashboard() {
    updateDashboardStats();
    loadRecentClients();
    loadActiveWorkflows();
    loadPendingTasks();
    loadComplianceStatus();
}

function updateDashboardStats() {
    const totalClients = demoData.clients.length;
    const activeWorkflows = demoData.workflows.filter(w => w.status === 'active').length;
    const pendingDocs = demoData.documents.filter(d => d.status === 'pending').length;
    const openTasks = demoData.tasks.filter(t => t.status !== 'completed').length;
    
    document.getElementById('total-clients').textContent = totalClients;
    document.getElementById('active-workflows').textContent = activeWorkflows;
    document.getElementById('pending-docs').textContent = pendingDocs;
    document.getElementById('open-tasks').textContent = openTasks;
}

function loadRecentClients() {
    const container = document.getElementById('recent-clients-list');
    if (!container) return;
    
    const recentClients = demoData.clients
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
    
    container.innerHTML = recentClients.map(client => `
        <div class="list-item">
            <div class="list-item-header">
                <div>
                    <div class="list-item-title">${client.name}</div>
                    <div class="list-item-meta">${client.contact} • ${client.email}</div>
                </div>
                <span class="status-badge ${client.status}">${client.status}</span>
            </div>
        </div>
    `).join('');
}

function loadActiveWorkflows() {
    const container = document.getElementById('active-workflows-list');
    if (!container) return;
    
    const activeWorkflows = demoData.workflows
        .filter(w => w.status === 'active')
        .slice(0, 5);
    
    container.innerHTML = activeWorkflows.map(workflow => `
        <div class="list-item">
            <div class="list-item-header">
                <div>
                    <div class="list-item-title">${workflow.name}</div>
                    <div class="list-item-meta">${workflow.clientName}</div>
                </div>
                <span class="status-badge ${workflow.status}">${workflow.status}</span>
            </div>
        </div>
    `).join('');
}

function loadPendingTasks() {
    const container = document.getElementById('pending-tasks-list');
    if (!container) return;
    
    const pendingTasks = demoData.tasks
        .filter(t => t.status !== 'completed')
        .slice(0, 5);
    
    container.innerHTML = pendingTasks.map(task => {
        const daysUntil = getDaysUntilDue(task.dueDate);
        const daysText = daysUntil !== null 
            ? (daysUntil < 0 ? `Overdue by ${Math.abs(daysUntil)} days` : `${daysUntil} days remaining`)
            : 'No due date';
        
        return `
            <div class="task-item">
                <div class="task-item-header">
                    <div>
                        <div class="list-item-title">${task.title}</div>
                        <div class="list-item-meta">${task.clientName} • Due: ${formatDate(task.dueDate)}</div>
                    </div>
                    <span class="task-priority ${task.priority}">${task.priority}</span>
                </div>
                <div class="list-item-meta">${daysText}</div>
            </div>
        `;
    }).join('');
}

function loadComplianceStatus() {
    const container = document.getElementById('compliance-status');
    if (!container) return;
    
    const totalClients = demoData.clients.length;
    const compliantClients = demoData.clients.filter(c => {
        const clientDocs = demoData.documents.filter(d => d.clientId === c.id);
        const expiredDocs = clientDocs.filter(d => {
            if (!d.expiryDate) return false;
            return new Date(d.expiryDate) < new Date();
        });
        return expiredDocs.length === 0 && clientDocs.length > 0;
    }).length;
    
    const complianceRate = totalClients > 0 ? Math.round((compliantClients / totalClients) * 100) : 0;
    const docsExpiringSoon = demoData.documents.filter(d => {
        if (!d.expiryDate) return false;
        const daysUntil = getDaysUntilDue(d.expiryDate);
        return daysUntil !== null && daysUntil > 0 && daysUntil <= 30;
    }).length;
    
    container.innerHTML = `
        <div class="compliance-item">
            <h4>Overall Compliance</h4>
            <div class="percentage">${complianceRate}%</div>
        </div>
        <div class="compliance-item">
            <h4>Compliant Clients</h4>
            <div class="percentage">${compliantClients}</div>
        </div>
        <div class="compliance-item">
            <h4>Docs Expiring Soon</h4>
            <div class="percentage">${docsExpiringSoon}</div>
        </div>
    `;
}

// Modal handling
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on outside click
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
});

