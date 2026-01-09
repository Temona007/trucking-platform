# Trucking Platform MVP

A comprehensive web platform for managing trucking companies, ensuring compliance, and streamlining workflows.

## Features

### 🏠 Dashboard
- Real-time statistics and metrics
- Recent clients overview
- Active workflows tracking
- Pending tasks display
- Compliance status monitoring

### 👥 Client Portal
- Complete client management system
- Add, edit, and delete clients
- Search and filter functionality
- Client status tracking (Active, Pending, Inactive)
- Detailed client information display

### 🔄 Workflow Management
- Create and manage multiple service workflows
- Service types: Company Formation, DOT Registration, MC Number, Insurance Setup, Compliance Audit, License Renewal
- Progress tracking with visual indicators
- Status management (Pending, Active, Completed)
- Filter workflows by status

### 📄 Document Tracking
- Upload and manage documents
- Document type categorization
- Status tracking (Pending, Approved, Expired, Rejected)
- Expiry date monitoring
- Search and filter capabilities

### ✅ Task Automation
- Kanban board interface for task management
- Priority levels (High, Medium, Low)
- Task assignment to team members
- Due date tracking with overdue alerts
- Status workflow (Pending → In Progress → Completed)

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Custom CSS with CSS Variables
- **Icons**: Font Awesome 6.4.0
- **Data Storage**: LocalStorage (Demo Data)

## Getting Started

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - No build process or server required for MVP

2. **Navigation**
   - Use the sidebar navigation to access different sections
   - Click on any menu item to navigate between pages

3. **Demo Data**
   - The application comes pre-loaded with demo data
   - All data is stored in browser's LocalStorage
   - Data persists between sessions

## Usage Guide

### Adding a New Client
1. Navigate to **Client Portal**
2. Click **"Add New Client"** button
3. Fill in the required information
4. Click **"Save Client"**

### Creating a Workflow
1. Navigate to **Workflows**
2. Click **"Create Workflow"** button
3. Select a client and service type
4. Set status and add description
5. Click **"Save Workflow"**

### Uploading a Document
1. Navigate to **Documents**
2. Click **"Upload Document"** button
3. Fill in document details
4. Select a file (demo - file upload is simulated)
5. Click **"Upload Document"**

### Creating a Task
1. Navigate to **Tasks**
2. Click **"Create Task"** button
3. Fill in task details
4. Set priority and assignee
5. Click **"Save Task"**

## Design Features

- **Professional Color Scheme**: Blue primary with complementary colors
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in, slide-up, and hover effects
- **Modern UI**: Clean, intuitive interface with card-based layouts
- **Accessibility**: Semantic HTML and keyboard navigation support

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Data Management

All data is stored locally in the browser's LocalStorage. To reset the data:
1. Open browser Developer Tools (F12)
2. Go to Application/Storage tab
3. Clear LocalStorage
4. Refresh the page

## Future Enhancements

- Backend API integration
- User authentication and authorization
- Real file upload functionality
- Email notifications
- Advanced reporting and analytics
- Mobile app version
- Multi-user collaboration features

## License

This is an MVP prototype for demonstration purposes.

