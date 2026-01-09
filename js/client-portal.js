// Client Portal JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadClients();
    setupEventListeners();
    populateClientSelects();
});

function setupEventListeners() {
    // Add client button
    const addBtn = document.getElementById('add-client-btn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            openAddClientModal();
        });
    }
    
    // Modal close buttons
    const closeModal = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel-btn');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            closeModal('client-modal');
            resetClientForm();
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            closeModal('client-modal');
            resetClientForm();
        });
    }
    
    // Client form submission
    const clientForm = document.getElementById('client-form');
    if (clientForm) {
        clientForm.addEventListener('submit', handleClientSubmit);
    }
    
    // Search functionality
    const searchInput = document.getElementById('client-search');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', handleFilter);
    }
}

function loadClients(filteredClients = null) {
    const container = document.getElementById('clients-grid');
    if (!container) return;
    
    const clients = filteredClients || demoData.clients;
    
    container.innerHTML = clients.map(client => `
        <div class="client-card" data-client-id="${client.id}">
            <div class="client-card-header">
                <div>
                    <div class="client-name">${client.name}</div>
                    <div class="client-contact">${client.contact}</div>
                </div>
                <div class="client-actions">
                    <button class="action-btn" onclick="editClient(${client.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn" onclick="deleteClient(${client.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="client-info">
                <div class="info-item">
                    <i class="fas fa-envelope"></i>
                    <span>${client.email}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-phone"></i>
                    <span>${client.phone}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${client.address}</span>
                </div>
            </div>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
                <span class="status-badge ${client.status}">${client.status}</span>
            </div>
        </div>
    `).join('');
}

function openAddClientModal() {
    const modal = document.getElementById('client-modal');
    const modalTitle = document.getElementById('modal-title');
    if (modalTitle) modalTitle.textContent = 'Add New Client';
    resetClientForm();
    openModal('client-modal');
}

function editClient(clientId) {
    const client = demoData.clients.find(c => c.id === clientId);
    if (!client) return;
    
    document.getElementById('client-id').value = client.id;
    document.getElementById('client-name').value = client.name;
    document.getElementById('client-contact').value = client.contact;
    document.getElementById('client-email').value = client.email;
    document.getElementById('client-phone').value = client.phone;
    document.getElementById('client-status').value = client.status;
    document.getElementById('client-address').value = client.address;
    
    const modalTitle = document.getElementById('modal-title');
    if (modalTitle) modalTitle.textContent = 'Edit Client';
    
    openModal('client-modal');
}

function deleteClient(clientId) {
    if (confirm('Are you sure you want to delete this client?')) {
        demoData.clients = demoData.clients.filter(c => c.id !== clientId);
        // Also remove related workflows, documents, and tasks
        demoData.workflows = demoData.workflows.filter(w => w.clientId !== clientId);
        demoData.documents = demoData.documents.filter(d => d.clientId !== clientId);
        demoData.tasks = demoData.tasks.filter(t => t.clientId !== clientId);
        
        saveData();
        loadClients();
        
        // Update dashboard if on dashboard page
        if (typeof initializeDashboard === 'function') {
            initializeDashboard();
        }
    }
}

function handleClientSubmit(e) {
    e.preventDefault();
    
    const clientId = document.getElementById('client-id').value;
    const clientData = {
        name: document.getElementById('client-name').value,
        contact: document.getElementById('client-contact').value,
        email: document.getElementById('client-email').value,
        phone: document.getElementById('client-phone').value,
        status: document.getElementById('client-status').value,
        address: document.getElementById('client-address').value
    };
    
    if (clientId) {
        // Update existing client
        const index = demoData.clients.findIndex(c => c.id === parseInt(clientId));
        if (index !== -1) {
            demoData.clients[index] = { ...demoData.clients[index], ...clientData };
        }
    } else {
        // Add new client
        const newClient = {
            id: getNextId('clients'),
            ...clientData,
            createdAt: new Date().toISOString().split('T')[0]
        };
        demoData.clients.push(newClient);
    }
    
    saveData();
    loadClients();
    closeModal('client-modal');
    resetClientForm();
    
    // Update dashboard if on dashboard page
    if (typeof initializeDashboard === 'function') {
        initializeDashboard();
    }
}

function resetClientForm() {
    const form = document.getElementById('client-form');
    if (form) {
        form.reset();
        document.getElementById('client-id').value = '';
    }
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const statusFilter = document.getElementById('status-filter').value;
    
    let filtered = demoData.clients.filter(client => {
        const matchesSearch = !searchTerm || 
            client.name.toLowerCase().includes(searchTerm) ||
            client.contact.toLowerCase().includes(searchTerm) ||
            client.email.toLowerCase().includes(searchTerm);
        
        const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });
    
    loadClients(filtered);
}

function handleFilter() {
    handleSearch({ target: document.getElementById('client-search') });
}

function populateClientSelects() {
    const selects = document.querySelectorAll('#workflow-client, #doc-client, #task-client');
    selects.forEach(select => {
        if (select) {
            select.innerHTML = '<option value="">Select Client</option>' +
                demoData.clients.map(client => 
                    `<option value="${client.id}">${client.name}</option>`
                ).join('');
        }
    });
}

// Make functions globally available
window.editClient = editClient;
window.deleteClient = deleteClient;

