// Data Management
class DataManager {
    constructor() {
        this.tasks = this.loadData('tasks') || [];
        this.projects = this.loadData('projects') || [];
        this.categories = this.loadData('categories') || [];
        this.initSampleData();
    }

    loadData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    initSampleData() {
        if (this.categories.length === 0) {
            this.categories = [
                { id: Date.now() + 1, name: 'Work', description: 'Work related tasks', color: '#667eea', icon: 'fa-briefcase' },
                { id: Date.now() + 2, name: 'Personal', description: 'Personal tasks', color: '#f093fb', icon: 'fa-user' },
                { id: Date.now() + 3, name: 'Learning', description: 'Learning and development', color: '#4facfe', icon: 'fa-book' }
            ];
            this.saveData('categories', this.categories);
        }

        if (this.projects.length === 0) {
            this.projects = [
                { id: Date.now() + 1, name: 'Website Redesign', description: 'Redesign company website', status: 'active', color: '#667eea', startDate: '2025-01-01', endDate: '2025-03-31' },
                { id: Date.now() + 2, name: 'Mobile App', description: 'Develop mobile application', status: 'active', color: '#43e97b', startDate: '2025-02-01', endDate: '2025-06-30' }
            ];
            this.saveData('projects', this.projects);
        }

        if (this.tasks.length === 0) {
            this.tasks = [
                { id: Date.now() + 1, title: 'Design mockups', description: 'Create UI mockups for homepage', priority: 'high', status: 'pending', projectId: this.projects[0]?.id, categoryId: this.categories[0]?.id, dueDate: '2025-01-15', createdAt: new Date().toISOString() },
                { id: Date.now() + 2, title: 'Setup development environment', description: 'Install required tools and frameworks', priority: 'medium', status: 'completed', projectId: this.projects[1]?.id, categoryId: this.categories[0]?.id, dueDate: '2025-01-10', createdAt: new Date().toISOString() }
            ];
            this.saveData('tasks', this.tasks);
        }
    }

    // Task CRUD
    getTasks() { return this.tasks; }
    
    getTask(id) { return this.tasks.find(t => t.id === id); }
    
    addTask(task) {
        task.id = Date.now();
        task.createdAt = new Date().toISOString();
        this.tasks.push(task);
        this.saveData('tasks', this.tasks);
        return task;
    }
    
    updateTask(id, updates) {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index !== -1) {
            this.tasks[index] = { ...this.tasks[index], ...updates };
            this.saveData('tasks', this.tasks);
            return this.tasks[index];
        }
        return null;
    }
    
    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveData('tasks', this.tasks);
    }

    // Project CRUD
    getProjects() { return this.projects; }
    
    getProject(id) { return this.projects.find(p => p.id === id); }
    
    addProject(project) {
        project.id = Date.now();
        project.createdAt = new Date().toISOString();
        this.projects.push(project);
        this.saveData('projects', this.projects);
        return project;
    }
    
    updateProject(id, updates) {
        const index = this.projects.findIndex(p => p.id === id);
        if (index !== -1) {
            this.projects[index] = { ...this.projects[index], ...updates };
            this.saveData('projects', this.projects);
            return this.projects[index];
        }
        return null;
    }
    
    deleteProject(id) {
        this.projects = this.projects.filter(p => p.id !== id);
        this.tasks.forEach(task => {
            if (task.projectId === id) {
                task.projectId = null;
            }
        });
        this.saveData('projects', this.projects);
        this.saveData('tasks', this.tasks);
    }

    // Category CRUD
    getCategories() { return this.categories; }
    
    getCategory(id) { return this.categories.find(c => c.id === id); }
    
    addCategory(category) {
        category.id = Date.now();
        category.createdAt = new Date().toISOString();
        this.categories.push(category);
        this.saveData('categories', this.categories);
        return category;
    }
    
    updateCategory(id, updates) {
        const index = this.categories.findIndex(c => c.id === id);
        if (index !== -1) {
            this.categories[index] = { ...this.categories[index], ...updates };
            this.saveData('categories', this.categories);
            return this.categories[index];
        }
        return null;
    }
    
    deleteCategory(id) {
        this.categories = this.categories.filter(c => c.id !== id);
        this.tasks.forEach(task => {
            if (task.categoryId === id) {
                task.categoryId = null;
            }
        });
        this.saveData('categories', this.categories);
        this.saveData('tasks', this.tasks);
    }
}

// Initialize Data Manager
const dataManager = new DataManager();

// Page Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = item.dataset.page;

            navItems.forEach(nav => nav.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));

            item.classList.add('active');
            document.getElementById(`${pageName}-page`).classList.add('active');

            // Refresh content when page changes
            if (pageName === 'dashboard') renderDashboard();
            else if (pageName === 'tasks') renderTasks();
            else if (pageName === 'projects') renderProjects();
            else if (pageName === 'categories') renderCategories();
        });
    });
}

// Dashboard
function renderDashboard() {
    const tasks = dataManager.getTasks();
    const projects = dataManager.getProjects();
    const categories = dataManager.getCategories();

    document.getElementById('total-tasks').textContent = tasks.length;
    document.getElementById('total-projects').textContent = projects.length;
    document.getElementById('total-categories').textContent = categories.length;
    document.getElementById('pending-tasks').textContent = tasks.filter(t => t.status === 'pending').length;

    const recentTasks = tasks.slice(-5).reverse();
    const recentTasksContainer = document.getElementById('recent-tasks');
    
    if (recentTasks.length === 0) {
        recentTasksContainer.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>No tasks yet</p></div>';
    } else {
        recentTasksContainer.innerHTML = recentTasks.map(task => createTaskCard(task)).join('');
    }
}

// Tasks
function renderTasks(filterStatus = 'all', filterPriority = 'all', searchQuery = '') {
    let tasks = dataManager.getTasks();

    if (filterStatus !== 'all') {
        tasks = tasks.filter(t => t.status === filterStatus);
    }
    if (filterPriority !== 'all') {
        tasks = tasks.filter(t => t.priority === filterPriority);
    }
    if (searchQuery) {
        tasks = tasks.filter(t => 
            t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.description?.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    const container = document.getElementById('tasks-list');
    
    if (tasks.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-tasks"></i><p>No tasks found</p></div>';
    } else {
        container.innerHTML = tasks.map(task => createTaskCard(task)).join('');
    }
}

function createTaskCard(task) {
    const project = task.projectId ? dataManager.getProject(task.projectId) : null;
    const category = task.categoryId ? dataManager.getCategory(task.categoryId) : null;
    
    return `
        <div class="task-card ${task.status === 'completed' ? 'completed' : ''}" style="border-left-color: ${project?.color || '#667eea'}">
            <div class="task-header">
                <div>
                    <div class="task-title">${task.title}</div>
                    ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
                </div>
            </div>
            <div class="task-meta">
                <span class="badge badge-priority-${task.priority}">
                    <i class="fas fa-flag"></i> ${task.priority}
                </span>
                <span class="badge badge-status">
                    <i class="fas fa-${task.status === 'completed' ? 'check-circle' : 'clock'}"></i> ${task.status}
                </span>
                ${project ? `<span class="badge badge-project">${project.name}</span>` : ''}
                ${category ? `<span class="badge badge-category">${category.name}</span>` : ''}
                ${task.dueDate ? `<span class="badge"><i class="fas fa-calendar"></i> ${formatDate(task.dueDate)}</span>` : ''}
            </div>
            <div class="task-actions">
                <button class="icon-btn" onclick="toggleTaskStatus(${task.id})" title="Toggle Status">
                    <i class="fas fa-${task.status === 'completed' ? 'undo' : 'check'}"></i>
                </button>
                <button class="icon-btn" onclick="editTask(${task.id})" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="icon-btn delete" onclick="deleteTask(${task.id})" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

function toggleTaskStatus(id) {
    const task = dataManager.getTask(id);
    if (task) {
        const newStatus = task.status === 'completed' ? 'pending' : 'completed';
        dataManager.updateTask(id, { status: newStatus });
        renderTasks();
        renderDashboard();
    }
}

function editTask(id) {
    const task = dataManager.getTask(id);
    if (task) {
        document.getElementById('task-modal-title').textContent = 'Edit Task';
        document.getElementById('task-id').value = task.id;
        document.getElementById('task-title').value = task.title;
        document.getElementById('task-description').value = task.description || '';
        document.getElementById('task-priority').value = task.priority;
        document.getElementById('task-status').value = task.status;
        document.getElementById('task-project').value = task.projectId || '';
        document.getElementById('task-category').value = task.categoryId || '';
        document.getElementById('task-due-date').value = task.dueDate || '';
        openModal('task-modal');
    }
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        dataManager.deleteTask(id);
        renderTasks();
        renderDashboard();
    }
}

// Projects
function renderProjects(filterStatus = 'all', searchQuery = '') {
    let projects = dataManager.getProjects();

    if (filterStatus !== 'all') {
        projects = projects.filter(p => p.status === filterStatus);
    }
    if (searchQuery) {
        projects = projects.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description?.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    const container = document.getElementById('projects-list');
    
    if (projects.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-folder"></i><p>No projects found</p></div>';
    } else {
        container.innerHTML = projects.map(project => createProjectCard(project)).join('');
    }
}

function createProjectCard(project) {
    const taskCount = dataManager.getTasks().filter(t => t.projectId === project.id).length;
    
    return `
        <div class="project-card" style="border-top-color: ${project.color}">
            <div class="project-name">${project.name}</div>
            ${project.description ? `<div class="project-description">${project.description}</div>` : ''}
            <div class="project-info">
                <div><i class="fas fa-tasks"></i> ${taskCount} tasks</div>
                <div><i class="fas fa-circle" style="color: ${project.color}"></i> ${project.status}</div>
                ${project.startDate ? `<div><i class="fas fa-calendar-start"></i> Start: ${formatDate(project.startDate)}</div>` : ''}
                ${project.endDate ? `<div><i class="fas fa-calendar-end"></i> End: ${formatDate(project.endDate)}</div>` : ''}
            </div>
            <div class="task-actions">
                <button class="icon-btn" onclick="editProject(${project.id})" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="icon-btn delete" onclick="deleteProject(${project.id})" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

function editProject(id) {
    const project = dataManager.getProject(id);
    if (project) {
        document.getElementById('project-modal-title').textContent = 'Edit Project';
        document.getElementById('project-id').value = project.id;
        document.getElementById('project-name').value = project.name;
        document.getElementById('project-description').value = project.description || '';
        document.getElementById('project-status').value = project.status;
        document.getElementById('project-color').value = project.color;
        document.getElementById('project-start-date').value = project.startDate || '';
        document.getElementById('project-end-date').value = project.endDate || '';
        openModal('project-modal');
    }
}

function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project? Tasks will be unassigned.')) {
        dataManager.deleteProject(id);
        renderProjects();
        renderDashboard();
    }
}

// Categories
function renderCategories(searchQuery = '') {
    let categories = dataManager.getCategories();

    if (searchQuery) {
        categories = categories.filter(c => 
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.description?.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    const container = document.getElementById('categories-list');
    
    if (categories.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-tags"></i><p>No categories found</p></div>';
    } else {
        container.innerHTML = categories.map(category => createCategoryCard(category)).join('');
    }
}

function createCategoryCard(category) {
    const taskCount = dataManager.getTasks().filter(t => t.categoryId === category.id).length;
    
    return `
        <div class="category-card">
            <div class="category-icon" style="background: ${category.color}">
                <i class="fas ${category.icon}"></i>
            </div>
            <div class="category-name">${category.name}</div>
            ${category.description ? `<div class="category-description">${category.description}</div>` : ''}
            <div class="category-count">${taskCount} tasks</div>
            <div class="task-actions">
                <button class="icon-btn" onclick="editCategory(${category.id})" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="icon-btn delete" onclick="deleteCategory(${category.id})" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

function editCategory(id) {
    const category = dataManager.getCategory(id);
    if (category) {
        document.getElementById('category-modal-title').textContent = 'Edit Category';
        document.getElementById('category-id').value = category.id;
        document.getElementById('category-name').value = category.name;
        document.getElementById('category-description').value = category.description || '';
        document.getElementById('category-color').value = category.color;
        document.getElementById('category-icon').value = category.icon;
        openModal('category-modal');
    }
}

function deleteCategory(id) {
    if (confirm('Are you sure you want to delete this category? Tasks will be unassigned.')) {
        dataManager.deleteCategory(id);
        renderCategories();
        renderDashboard();
    }
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    // Reset form
    const form = document.querySelector(`#${modalId} form`);
    if (form) form.reset();
}

// Form Handlers
function initForms() {
    // Task Form
    document.getElementById('task-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('task-id').value;
        const task = {
            title: document.getElementById('task-title').value,
            description: document.getElementById('task-description').value,
            priority: document.getElementById('task-priority').value,
            status: document.getElementById('task-status').value,
            projectId: parseInt(document.getElementById('task-project').value) || null,
            categoryId: parseInt(document.getElementById('task-category').value) || null,
            dueDate: document.getElementById('task-due-date').value || null
        };

        if (id) {
            dataManager.updateTask(parseInt(id), task);
        } else {
            dataManager.addTask(task);
        }

        closeModal('task-modal');
        renderTasks();
        renderDashboard();
    });

    // Project Form
    document.getElementById('project-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('project-id').value;
        const project = {
            name: document.getElementById('project-name').value,
            description: document.getElementById('project-description').value,
            status: document.getElementById('project-status').value,
            color: document.getElementById('project-color').value,
            startDate: document.getElementById('project-start-date').value || null,
            endDate: document.getElementById('project-end-date').value || null
        };

        if (id) {
            dataManager.updateProject(parseInt(id), project);
        } else {
            dataManager.addProject(project);
        }

        closeModal('project-modal');
        renderProjects();
        renderDashboard();
        populateProjectSelect();
    });

    // Category Form
    document.getElementById('category-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('category-id').value;
        const category = {
            name: document.getElementById('category-name').value,
            description: document.getElementById('category-description').value,
            color: document.getElementById('category-color').value,
            icon: document.getElementById('category-icon').value
        };

        if (id) {
            dataManager.updateCategory(parseInt(id), category);
        } else {
            dataManager.addCategory(category);
        }

        closeModal('category-modal');
        renderCategories();
        renderDashboard();
        populateCategorySelect();
    });
}

// Populate Selects
function populateProjectSelect() {
    const select = document.getElementById('task-project');
    const projects = dataManager.getProjects();
    select.innerHTML = '<option value="">No Project</option>' + 
        projects.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
}

function populateCategorySelect() {
    const select = document.getElementById('task-category');
    const categories = dataManager.getCategories();
    select.innerHTML = '<option value="">No Category</option>' + 
        categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Event Listeners
function initEventListeners() {
    // Add buttons
    document.getElementById('add-task-btn-dashboard').addEventListener('click', () => {
        document.getElementById('task-modal-title').textContent = 'Add Task';
        document.getElementById('task-form').reset();
        document.getElementById('task-id').value = '';
        openModal('task-modal');
    });

    document.getElementById('add-task-btn').addEventListener('click', () => {
        document.getElementById('task-modal-title').textContent = 'Add Task';
        document.getElementById('task-form').reset();
        document.getElementById('task-id').value = '';
        openModal('task-modal');
    });

    document.getElementById('add-project-btn').addEventListener('click', () => {
        document.getElementById('project-modal-title').textContent = 'Add Project';
        document.getElementById('project-form').reset();
        document.getElementById('project-id').value = '';
        openModal('project-modal');
    });

    document.getElementById('add-category-btn').addEventListener('click', () => {
        document.getElementById('category-modal-title').textContent = 'Add Category';
        document.getElementById('category-form').reset();
        document.getElementById('category-id').value = '';
        openModal('category-modal');
    });

    // Search and filters
    document.getElementById('task-search').addEventListener('input', (e) => {
        const status = document.getElementById('task-filter-status').value;
        const priority = document.getElementById('task-filter-priority').value;
        renderTasks(status, priority, e.target.value);
    });

    document.getElementById('task-filter-status').addEventListener('change', (e) => {
        const priority = document.getElementById('task-filter-priority').value;
        const search = document.getElementById('task-search').value;
        renderTasks(e.target.value, priority, search);
    });

    document.getElementById('task-filter-priority').addEventListener('change', (e) => {
        const status = document.getElementById('task-filter-status').value;
        const search = document.getElementById('task-search').value;
        renderTasks(status, e.target.value, search);
    });

    document.getElementById('project-search').addEventListener('input', (e) => {
        const status = document.getElementById('project-filter-status').value;
        renderProjects(status, e.target.value);
    });

    document.getElementById('project-filter-status').addEventListener('change', (e) => {
        const search = document.getElementById('project-search').value;
        renderProjects(e.target.value, search);
    });

    document.getElementById('category-search').addEventListener('input', (e) => {
        renderCategories(e.target.value);
    });

    // Close modal on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initForms();
    initEventListeners();
    populateProjectSelect();
    populateCategorySelect();
    renderDashboard();
});
