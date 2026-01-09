// Workflows JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadWorkflows();
    setupEventListeners();
    populateClientSelects();
});

function setupEventListeners() {
    // Create workflow button
    const createBtn = document.getElementById('create-workflow-btn');
    if (createBtn) {
        createBtn.addEventListener('click', () => {
            openAddWorkflowModal();
        });
    }
    
    // Modal close buttons
    const closeModal = document.getElementById('close-workflow-modal');
    const cancelBtn = document.getElementById('cancel-workflow-btn');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            closeModal('workflow-modal');
            resetWorkflowForm();
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            closeModal('workflow-modal');
            resetWorkflowForm();
        });
    }
    
    // Workflow form submission
    const workflowForm = document.getElementById('workflow-form');
    if (workflowForm) {
        workflowForm.addEventListener('submit', handleWorkflowSubmit);
    }
    
    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const tab = btn.dataset.tab;
            filterWorkflows(tab);
        });
    });
}

function loadWorkflows(filteredWorkflows = null) {
    const container = document.getElementById('workflows-container');
    if (!container) return;
    
    const workflows = filteredWorkflows || demoData.workflows;
    
    container.innerHTML = workflows.map(workflow => {
        const client = demoData.clients.find(c => c.id === workflow.clientId);
        const serviceTypeLabels = {
            'company-formation': 'Company Formation',
            'dot-registration': 'DOT Registration',
            'mc-number': 'MC Number',
            'insurance-setup': 'Insurance Setup',
            'compliance-audit': 'Compliance Audit',
            'license-renewal': 'License Renewal'
        };
        
        return `
            <div class="workflow-card">
                <div class="workflow-header">
                    <div>
                        <div class="workflow-title">${workflow.name}</div>
                        <div class="workflow-client">${workflow.clientName || 'Unknown Client'}</div>
                    </div>
                    <span class="status-badge ${workflow.status}">${workflow.status}</span>
                </div>
                <div class="workflow-body">
                    <div class="workflow-info">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span style="font-size: 0.875rem; color: var(--text-secondary);">Service Type:</span>
                            <span style="font-weight: 600;">${serviceTypeLabels[workflow.serviceType] || workflow.serviceType}</span>
                        </div>
                        <div class="workflow-progress">
                            <div class="progress-bar" style="width: ${workflow.progress}%"></div>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-top: 0.5rem; font-size: 0.75rem; color: var(--text-secondary);">
                            <span>Progress: ${workflow.progress}%</span>
                            <span>Due: ${formatDate(workflow.dueDate)}</span>
                        </div>
                    </div>
                </div>
                ${workflow.description ? `<div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); font-size: 0.875rem; color: var(--text-secondary);">${workflow.description}</div>` : ''}
                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <button class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.8125rem;" onclick="editWorkflow(${workflow.id})">Edit</button>
                    <button class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.8125rem;" onclick="deleteWorkflow(${workflow.id})">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

function openAddWorkflowModal() {
    const modal = document.getElementById('workflow-modal');
    const modalTitle = document.getElementById('workflow-modal-title');
    if (modalTitle) modalTitle.textContent = 'Create New Workflow';
    resetWorkflowForm();
    openModal('workflow-modal');
}

function editWorkflow(workflowId) {
    const workflow = demoData.workflows.find(w => w.id === workflowId);
    if (!workflow) return;
    
    document.getElementById('workflow-id').value = workflow.id;
    document.getElementById('workflow-name').value = workflow.name;
    document.getElementById('workflow-client').value = workflow.clientId;
    document.getElementById('workflow-service').value = workflow.serviceType;
    document.getElementById('workflow-status').value = workflow.status;
    document.getElementById('workflow-description').value = workflow.description || '';
    
    const modalTitle = document.getElementById('workflow-modal-title');
    if (modalTitle) modalTitle.textContent = 'Edit Workflow';
    
    openModal('workflow-modal');
}

function deleteWorkflow(workflowId) {
    if (confirm('Are you sure you want to delete this workflow?')) {
        demoData.workflows = demoData.workflows.filter(w => w.id !== workflowId);
        saveData();
        loadWorkflows();
        
        // Update dashboard if on dashboard page
        if (typeof initializeDashboard === 'function') {
            initializeDashboard();
        }
    }
}

function handleWorkflowSubmit(e) {
    e.preventDefault();
    
    const workflowId = document.getElementById('workflow-id').value;
    const clientId = parseInt(document.getElementById('workflow-client').value);
    const client = demoData.clients.find(c => c.id === clientId);
    
    const workflowData = {
        name: document.getElementById('workflow-name').value,
        clientId: clientId,
        clientName: client ? client.name : 'Unknown',
        serviceType: document.getElementById('workflow-service').value,
        status: document.getElementById('workflow-status').value,
        description: document.getElementById('workflow-description').value
    };
    
    if (workflowId) {
        // Update existing workflow
        const index = demoData.workflows.findIndex(w => w.id === parseInt(workflowId));
        if (index !== -1) {
            demoData.workflows[index] = { 
                ...demoData.workflows[index], 
                ...workflowData 
            };
        }
    } else {
        // Add new workflow
        const newWorkflow = {
            id: getNextId('workflows'),
            ...workflowData,
            progress: workflowData.status === 'completed' ? 100 : workflowData.status === 'active' ? 50 : 0,
            createdAt: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        };
        demoData.workflows.push(newWorkflow);
    }
    
    saveData();
    loadWorkflows();
    closeModal('workflow-modal');
    resetWorkflowForm();
    
    // Update dashboard if on dashboard page
    if (typeof initializeDashboard === 'function') {
        initializeDashboard();
    }
}

function resetWorkflowForm() {
    const form = document.getElementById('workflow-form');
    if (form) {
        form.reset();
        document.getElementById('workflow-id').value = '';
    }
}

function filterWorkflows(tab) {
    let filtered = demoData.workflows;
    
    if (tab === 'active') {
        filtered = demoData.workflows.filter(w => w.status === 'active');
    } else if (tab === 'pending') {
        filtered = demoData.workflows.filter(w => w.status === 'pending');
    } else if (tab === 'completed') {
        filtered = demoData.workflows.filter(w => w.status === 'completed');
    }
    
    loadWorkflows(filtered);
}

function populateClientSelects() {
    const select = document.getElementById('workflow-client');
    if (select) {
        select.innerHTML = '<option value="">Select Client</option>' +
            demoData.clients.map(client => 
                `<option value="${client.id}">${client.name}</option>`
            ).join('');
    }
}

// Make functions globally available
window.editWorkflow = editWorkflow;
window.deleteWorkflow = deleteWorkflow;

