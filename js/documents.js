// Documents JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadDocuments();
    setupEventListeners();
    populateClientSelects();
});

function setupEventListeners() {
    // Upload document button
    const uploadBtn = document.getElementById('upload-doc-btn');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', () => {
            openUploadDocModal();
        });
    }
    
    // Modal close buttons
    const closeModal = document.getElementById('close-doc-modal');
    const cancelBtn = document.getElementById('cancel-doc-btn');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            closeModal('doc-modal');
            resetDocForm();
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            closeModal('doc-modal');
            resetDocForm();
        });
    }
    
    // Document form submission
    const docForm = document.getElementById('doc-form');
    if (docForm) {
        docForm.addEventListener('submit', handleDocSubmit);
    }
    
    // Search functionality
    const searchInput = document.getElementById('doc-search');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Filter functionality
    const typeFilter = document.getElementById('doc-type-filter');
    const statusFilter = document.getElementById('doc-status-filter');
    
    if (typeFilter) {
        typeFilter.addEventListener('change', handleFilter);
    }
    
    if (statusFilter) {
        statusFilter.addEventListener('change', handleFilter);
    }
    
    // File upload styling
    const fileInput = document.getElementById('doc-file');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const label = document.querySelector('.file-upload-label span');
            if (label && e.target.files.length > 0) {
                label.textContent = e.target.files[0].name;
            }
        });
    }
}

function loadDocuments(filteredDocuments = null) {
    const tbody = document.getElementById('documents-table-body');
    if (!tbody) return;
    
    const documents = filteredDocuments || demoData.documents;
    
    tbody.innerHTML = documents.map(doc => {
        const statusClass = doc.status === 'approved' ? 'completed' : 
                           doc.status === 'pending' ? 'pending' : 
                           doc.status === 'expired' ? 'inactive' : 'inactive';
        
        return `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-file-pdf" style="color: var(--danger-color);"></i>
                        <span style="font-weight: 600;">${doc.name}</span>
                    </div>
                </td>
                <td>${doc.clientName}</td>
                <td>
                    <span style="text-transform: capitalize;">${doc.type}</span>
                </td>
                <td>
                    <span class="status-badge ${statusClass}">${doc.status}</span>
                </td>
                <td>${formatDate(doc.uploadDate)}</td>
                <td>${formatDate(doc.expiryDate) || 'N/A'}</td>
                <td>
                    <div class="table-actions">
                        <button class="action-btn" onclick="viewDocument(${doc.id})" title="View">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn" onclick="editDocument(${doc.id})" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn" onclick="deleteDocument(${doc.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function openUploadDocModal() {
    const modal = document.getElementById('doc-modal');
    resetDocForm();
    
    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    const uploadDateInput = document.getElementById('doc-upload-date');
    if (uploadDateInput) {
        uploadDateInput.value = today;
    }
    
    openModal('doc-modal');
}

function editDocument(docId) {
    const doc = demoData.documents.find(d => d.id === docId);
    if (!doc) return;
    
    // Note: In a real app, we'd have a hidden input for doc ID
    // For now, we'll store it in a data attribute
    const form = document.getElementById('doc-form');
    form.dataset.docId = doc.id;
    
    document.getElementById('doc-name').value = doc.name;
    document.getElementById('doc-client').value = doc.clientId;
    document.getElementById('doc-type').value = doc.type;
    document.getElementById('doc-status').value = doc.status;
    document.getElementById('doc-upload-date').value = doc.uploadDate;
    document.getElementById('doc-expiry-date').value = doc.expiryDate || '';
    
    const label = document.querySelector('.file-upload-label span');
    if (label) {
        label.textContent = doc.fileName || 'Choose file or drag and drop';
    }
    
    openModal('doc-modal');
}

function deleteDocument(docId) {
    if (confirm('Are you sure you want to delete this document?')) {
        demoData.documents = demoData.documents.filter(d => d.id !== docId);
        saveData();
        loadDocuments();
        
        // Update dashboard if on dashboard page
        if (typeof initializeDashboard === 'function') {
            initializeDashboard();
        }
    }
}

function viewDocument(docId) {
    const doc = demoData.documents.find(d => d.id === docId);
    if (doc) {
        alert(`Document: ${doc.name}\n\nThis is a demo. In a real application, this would open the document viewer.`);
    }
}

function handleDocSubmit(e) {
    e.preventDefault();
    
    const form = document.getElementById('doc-form');
    const docId = form.dataset.docId;
    const clientId = parseInt(document.getElementById('doc-client').value);
    const client = demoData.clients.find(c => c.id === clientId);
    
    const fileInput = document.getElementById('doc-file');
    const fileName = fileInput.files.length > 0 ? fileInput.files[0].name : 
                    (docId ? demoData.documents.find(d => d.id === parseInt(docId))?.fileName : 'document.pdf');
    
    const docData = {
        name: document.getElementById('doc-name').value,
        clientId: clientId,
        clientName: client ? client.name : 'Unknown',
        type: document.getElementById('doc-type').value,
        status: document.getElementById('doc-status').value,
        uploadDate: document.getElementById('doc-upload-date').value,
        expiryDate: document.getElementById('doc-expiry-date').value || null,
        fileName: fileName
    };
    
    if (docId) {
        // Update existing document
        const index = demoData.documents.findIndex(d => d.id === parseInt(docId));
        if (index !== -1) {
            demoData.documents[index] = { ...demoData.documents[index], ...docData };
        }
    } else {
        // Add new document
        const newDoc = {
            id: getNextId('documents'),
            ...docData
        };
        demoData.documents.push(newDoc);
    }
    
    saveData();
    loadDocuments();
    closeModal('doc-modal');
    resetDocForm();
    
    // Update dashboard if on dashboard page
    if (typeof initializeDashboard === 'function') {
        initializeDashboard();
    }
}

function resetDocForm() {
    const form = document.getElementById('doc-form');
    if (form) {
        form.reset();
        delete form.dataset.docId;
        const label = document.querySelector('.file-upload-label span');
        if (label) {
            label.textContent = 'Choose file or drag and drop';
        }
    }
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const typeFilter = document.getElementById('doc-type-filter').value;
    const statusFilter = document.getElementById('doc-status-filter').value;
    
    let filtered = demoData.documents.filter(doc => {
        const matchesSearch = !searchTerm || 
            doc.name.toLowerCase().includes(searchTerm) ||
            doc.clientName.toLowerCase().includes(searchTerm);
        
        const matchesType = typeFilter === 'all' || doc.type === typeFilter;
        const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
        
        return matchesSearch && matchesType && matchesStatus;
    });
    
    loadDocuments(filtered);
}

function handleFilter() {
    const searchInput = document.getElementById('doc-search');
    handleSearch({ target: searchInput });
}

function populateClientSelects() {
    const select = document.getElementById('doc-client');
    if (select) {
        select.innerHTML = '<option value="">Select Client</option>' +
            demoData.clients.map(client => 
                `<option value="${client.id}">${client.name}</option>`
            ).join('');
    }
}

// Make functions globally available
window.editDocument = editDocument;
window.deleteDocument = deleteDocument;
window.viewDocument = viewDocument;

