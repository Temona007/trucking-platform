// Tasks JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    setupEventListeners();
    populateClientSelects();
});

function setupEventListeners() {
    // Create task button
    const createBtn = document.getElementById('create-task-btn');
    if (createBtn) {
        createBtn.addEventListener('click', () => {
            openAddTaskModal();
        });
    }
    
    // Modal close buttons
    const closeModal = document.getElementById('close-task-modal');
    const cancelBtn = document.getElementById('cancel-task-btn');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            closeModal('task-modal');
            resetTaskForm();
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            closeModal('task-modal');
            resetTaskForm();
        });
    }
    
    // Task form submission
    const taskForm = document.getElementById('task-form');
    if (taskForm) {
        taskForm.addEventListener('submit', handleTaskSubmit);
    }
    
    // Search functionality
    const searchInput = document.getElementById('task-search');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Filter functionality
    const priorityFilter = document.getElementById('task-priority-filter');
    const statusFilter = document.getElementById('task-status-filter');
    
    if (priorityFilter) {
        priorityFilter.addEventListener('change', handleFilter);
    }
    
    if (statusFilter) {
        statusFilter.addEventListener('change', handleFilter);
    }
}

function loadTasks(filteredTasks = null) {
    const tasks = filteredTasks || demoData.tasks;
    
    const pendingTasks = tasks.filter(t => t.status === 'pending');
    const inProgressTasks = tasks.filter(t => t.status === 'in-progress');
    const completedTasks = tasks.filter(t => t.status === 'completed');
    
    // Update counts
    document.getElementById('pending-count').textContent = pendingTasks.length;
    document.getElementById('in-progress-count').textContent = inProgressTasks.length;
    document.getElementById('completed-count').textContent = completedTasks.length;
    
    // Load tasks into columns
    loadTaskColumn('pending-tasks', pendingTasks);
    loadTaskColumn('in-progress-tasks', inProgressTasks);
    loadTaskColumn('completed-tasks', completedTasks);
}

function loadTaskColumn(columnId, tasks) {
    const column = document.getElementById(columnId);
    if (!column) return;
    
    column.innerHTML = tasks.map(task => {
        const daysUntil = getDaysUntilDue(task.dueDate);
        const daysText = daysUntil !== null 
            ? (daysUntil < 0 ? `Overdue by ${Math.abs(daysUntil)} days` : `${daysUntil} days remaining`)
            : 'No due date';
        
        const clientInfo = task.clientId ? 
            `<div class="kanban-card-meta">Client: ${task.clientName || 'Unknown'}</div>` : '';
        
        return `
            <div class="kanban-card" data-task-id="${task.id}">
                <div class="kanban-card-header">
                    <div class="kanban-card-title">${task.title}</div>
                    <span class="task-priority ${task.priority}">${task.priority}</span>
                </div>
                ${task.description ? `<div style="font-size: 0.8125rem; color: var(--text-secondary); margin-bottom: 0.5rem;">${task.description}</div>` : ''}
                ${clientInfo}
                <div class="kanban-card-meta">Due: ${formatDate(task.dueDate) || 'No due date'}</div>
                <div class="kanban-card-meta" style="color: ${daysUntil !== null && daysUntil < 0 ? 'var(--danger-color)' : ''};">${daysText}</div>
                <div style="margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--border-color); display: flex; gap: 0.5rem;">
                    <button class="btn btn-secondary" style="padding: 0.375rem 0.75rem; font-size: 0.75rem; flex: 1;" onclick="editTask(${task.id})">Edit</button>
                    <button class="btn btn-secondary" style="padding: 0.375rem 0.75rem; font-size: 0.75rem; flex: 1;" onclick="deleteTask(${task.id})">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

function openAddTaskModal() {
    const modal = document.getElementById('task-modal');
    const modalTitle = document.getElementById('task-modal-title');
    if (modalTitle) modalTitle.textContent = 'Create New Task';
    resetTaskForm();
    openModal('task-modal');
}

function editTask(taskId) {
    const task = demoData.tasks.find(t => t.id === taskId);
    if (!task) return;
    
    document.getElementById('task-id').value = task.id;
    document.getElementById('task-title').value = task.title;
    document.getElementById('task-client').value = task.clientId || '';
    document.getElementById('task-priority').value = task.priority;
    document.getElementById('task-status').value = task.status;
    document.getElementById('task-assignee').value = task.assignee || '';
    document.getElementById('task-due-date').value = task.dueDate || '';
    document.getElementById('task-description').value = task.description || '';
    
    const modalTitle = document.getElementById('task-modal-title');
    if (modalTitle) modalTitle.textContent = 'Edit Task';
    
    openModal('task-modal');
}

function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        demoData.tasks = demoData.tasks.filter(t => t.id !== taskId);
        saveData();
        loadTasks();
        
        // Update dashboard if on dashboard page
        if (typeof initializeDashboard === 'function') {
            initializeDashboard();
        }
    }
}

function handleTaskSubmit(e) {
    e.preventDefault();
    
    const taskId = document.getElementById('task-id').value;
    const clientId = document.getElementById('task-client').value;
    const client = clientId ? demoData.clients.find(c => c.id === parseInt(clientId)) : null;
    
    const taskData = {
        title: document.getElementById('task-title').value,
        clientId: clientId ? parseInt(clientId) : null,
        clientName: client ? client.name : null,
        priority: document.getElementById('task-priority').value,
        status: document.getElementById('task-status').value,
        assignee: document.getElementById('task-assignee').value || null,
        dueDate: document.getElementById('task-due-date').value || null,
        description: document.getElementById('task-description').value || ''
    };
    
    if (taskId) {
        // Update existing task
        const index = demoData.tasks.findIndex(t => t.id === parseInt(taskId));
        if (index !== -1) {
            demoData.tasks[index] = { ...demoData.tasks[index], ...taskData };
        }
    } else {
        // Add new task
        const newTask = {
            id: getNextId('tasks'),
            ...taskData,
            createdAt: new Date().toISOString().split('T')[0]
        };
        demoData.tasks.push(newTask);
    }
    
    saveData();
    loadTasks();
    closeModal('task-modal');
    resetTaskForm();
    
    // Update dashboard if on dashboard page
    if (typeof initializeDashboard === 'function') {
        initializeDashboard();
    }
}

function resetTaskForm() {
    const form = document.getElementById('task-form');
    if (form) {
        form.reset();
        document.getElementById('task-id').value = '';
    }
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const priorityFilter = document.getElementById('task-priority-filter').value;
    const statusFilter = document.getElementById('task-status-filter').value;
    
    let filtered = demoData.tasks.filter(task => {
        const matchesSearch = !searchTerm || 
            task.title.toLowerCase().includes(searchTerm) ||
            (task.clientName && task.clientName.toLowerCase().includes(searchTerm)) ||
            (task.description && task.description.toLowerCase().includes(searchTerm));
        
        const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
        const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
        
        return matchesSearch && matchesPriority && matchesStatus;
    });
    
    loadTasks(filtered);
}

function handleFilter() {
    const searchInput = document.getElementById('task-search');
    handleSearch({ target: searchInput });
}

function populateClientSelects() {
    const select = document.getElementById('task-client');
    if (select) {
        select.innerHTML = '<option value="">Select Client</option>' +
            demoData.clients.map(client => 
                `<option value="${client.id}">${client.name}</option>`
            ).join('');
    }
}

// Make functions globally available
window.editTask = editTask;
window.deleteTask = deleteTask;

