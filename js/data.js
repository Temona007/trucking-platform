// Demo Data Storage
let demoData = {
    clients: [
        {
            id: 1,
            name: "ABC Trucking LLC",
            contact: "John Smith",
            email: "john@abctrucking.com",
            phone: "(555) 123-4567",
            address: "123 Main St, City, State 12345",
            status: "active",
            createdAt: "2024-01-15"
        },
        {
            id: 2,
            name: "Fast Freight Inc",
            contact: "Sarah Johnson",
            email: "sarah@fastfreight.com",
            phone: "(555) 234-5678",
            address: "456 Oak Ave, City, State 12345",
            status: "active",
            createdAt: "2024-02-20"
        },
        {
            id: 3,
            name: "Reliable Transport Co",
            contact: "Mike Davis",
            email: "mike@reliable.com",
            phone: "(555) 345-6789",
            address: "789 Pine Rd, City, State 12345",
            status: "pending",
            createdAt: "2024-03-10"
        },
        {
            id: 4,
            name: "Nationwide Logistics",
            contact: "Emily Brown",
            email: "emily@nationwide.com",
            phone: "(555) 456-7890",
            address: "321 Elm St, City, State 12345",
            status: "active",
            createdAt: "2024-01-05"
        },
        {
            id: 5,
            name: "Coast to Coast Transport",
            contact: "Robert Wilson",
            email: "robert@coasttocoast.com",
            phone: "(555) 567-8901",
            address: "654 Maple Dr, City, State 12345",
            status: "inactive",
            createdAt: "2023-12-01"
        }
    ],
    
    workflows: [
        {
            id: 1,
            name: "DOT Registration - ABC Trucking",
            clientId: 1,
            clientName: "ABC Trucking LLC",
            serviceType: "dot-registration",
            status: "active",
            progress: 65,
            description: "Complete DOT registration process for new trucking company",
            createdAt: "2024-01-20",
            dueDate: "2024-04-15"
        },
        {
            id: 2,
            name: "MC Number Application - Fast Freight",
            clientId: 2,
            clientName: "Fast Freight Inc",
            serviceType: "mc-number",
            status: "pending",
            progress: 30,
            description: "Apply for Motor Carrier number",
            createdAt: "2024-02-25",
            dueDate: "2024-05-01"
        },
        {
            id: 3,
            name: "Insurance Setup - Reliable Transport",
            clientId: 3,
            clientName: "Reliable Transport Co",
            serviceType: "insurance-setup",
            status: "active",
            progress: 80,
            description: "Set up commercial trucking insurance",
            createdAt: "2024-03-12",
            dueDate: "2024-03-30"
        },
        {
            id: 4,
            name: "Compliance Audit - Nationwide",
            clientId: 4,
            clientName: "Nationwide Logistics",
            serviceType: "compliance-audit",
            status: "completed",
            progress: 100,
            description: "Annual compliance audit review",
            createdAt: "2024-01-10",
            dueDate: "2024-02-28"
        },
        {
            id: 5,
            name: "Company Formation - Coast to Coast",
            clientId: 5,
            clientName: "Coast to Coast Transport",
            serviceType: "company-formation",
            status: "active",
            progress: 45,
            description: "Form new LLC for trucking business",
            createdAt: "2024-03-01",
            dueDate: "2024-04-20"
        }
    ],
    
    documents: [
        {
            id: 1,
            name: "DOT Registration Certificate",
            clientId: 1,
            clientName: "ABC Trucking LLC",
            type: "registration",
            status: "approved",
            uploadDate: "2024-01-25",
            expiryDate: "2025-01-25",
            fileName: "dot-certificate.pdf"
        },
        {
            id: 2,
            name: "Commercial Insurance Policy",
            clientId: 2,
            clientName: "Fast Freight Inc",
            type: "insurance",
            status: "pending",
            uploadDate: "2024-02-28",
            expiryDate: "2025-02-28",
            fileName: "insurance-policy.pdf"
        },
        {
            id: 3,
            name: "MC Number Certificate",
            clientId: 3,
            clientName: "Reliable Transport Co",
            type: "registration",
            status: "approved",
            uploadDate: "2024-03-15",
            expiryDate: null,
            fileName: "mc-certificate.pdf"
        },
        {
            id: 4,
            name: "CDL License Copy",
            clientId: 1,
            clientName: "ABC Trucking LLC",
            type: "license",
            status: "approved",
            uploadDate: "2024-01-20",
            expiryDate: "2026-01-20",
            fileName: "cdl-license.pdf"
        },
        {
            id: 5,
            name: "Compliance Audit Report",
            clientId: 4,
            clientName: "Nationwide Logistics",
            type: "compliance",
            status: "approved",
            uploadDate: "2024-02-15",
            expiryDate: "2025-02-15",
            fileName: "audit-report.pdf"
        },
        {
            id: 6,
            name: "Vehicle Registration",
            clientId: 2,
            clientName: "Fast Freight Inc",
            type: "registration",
            status: "expired",
            uploadDate: "2023-12-01",
            expiryDate: "2024-03-01",
            fileName: "vehicle-reg.pdf"
        }
    ],
    
    tasks: [
        {
            id: 1,
            title: "Review DOT application documents",
            clientId: 1,
            clientName: "ABC Trucking LLC",
            priority: "high",
            status: "pending",
            assignee: "admin",
            dueDate: "2024-04-10",
            description: "Review and verify all DOT registration documents",
            createdAt: "2024-04-01"
        },
        {
            id: 2,
            title: "Follow up on MC number application",
            clientId: 2,
            clientName: "Fast Freight Inc",
            priority: "medium",
            status: "in-progress",
            assignee: "employee1",
            dueDate: "2024-04-15",
            description: "Contact FMCSA regarding MC number status",
            createdAt: "2024-03-28"
        },
        {
            id: 3,
            title: "Update insurance policy information",
            clientId: 3,
            clientName: "Reliable Transport Co",
            priority: "high",
            status: "pending",
            assignee: "employee2",
            dueDate: "2024-04-05",
            description: "Update insurance policy details in system",
            createdAt: "2024-04-02"
        },
        {
            id: 4,
            title: "Schedule compliance review meeting",
            clientId: 4,
            clientName: "Nationwide Logistics",
            priority: "medium",
            status: "completed",
            assignee: "admin",
            dueDate: "2024-03-25",
            description: "Schedule quarterly compliance review",
            createdAt: "2024-03-20"
        },
        {
            id: 5,
            title: "Prepare LLC formation documents",
            clientId: 5,
            clientName: "Coast to Coast Transport",
            priority: "low",
            status: "in-progress",
            assignee: "employee1",
            dueDate: "2024-04-20",
            description: "Prepare all necessary LLC formation paperwork",
            createdAt: "2024-03-15"
        },
        {
            id: 6,
            title: "Renew expired vehicle registration",
            clientId: 2,
            clientName: "Fast Freight Inc",
            priority: "high",
            status: "pending",
            assignee: "employee2",
            dueDate: "2024-04-08",
            description: "Process renewal for expired vehicle registration",
            createdAt: "2024-04-03"
        }
    ]
};

// Local Storage Management
function saveData() {
    localStorage.setItem('truckingPlatformData', JSON.stringify(demoData));
}

function loadData() {
    const saved = localStorage.getItem('truckingPlatformData');
    if (saved) {
        demoData = JSON.parse(saved);
    }
}

// Initialize data on load
loadData();

// Helper functions
function getNextId(collection) {
    const items = demoData[collection];
    return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function getDaysUntilDue(dueDate) {
    if (!dueDate) return null;
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

