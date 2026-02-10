document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatHistory = document.getElementById('chat-history');
    const navItems = document.querySelectorAll('.nav-item');
    const viewSections = document.querySelectorAll('.view-section');
    const contactsGrid = document.getElementById('contacts-grid');
    const taskInput = document.getElementById('new-task-input');
    const taskList = document.getElementById('task-list');
    const documentsList = document.getElementById('documents-list');

    // State (now fetched from API)
    let searchData = { contacts: [], processes: [], faqs: [] };
    let contactsList = [];
    let myTasks = [];
    let myDocuments = [];

    // --- Initialization ---
    fetchSearchData();
    fetchTasks();
    fetchDocuments();

    // --- Navigation Logic ---
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = item.getAttribute('data-view');

            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            viewSections.forEach(section => {
                section.classList.remove('active');
                if (section.id === `${targetView}-view`) {
                    section.classList.add('active');
                }
            });

            if (targetView === 'contacts') fetchContacts();
            if (targetView === 'tasks') fetchTasks();
            if (targetView === 'documents') fetchDocuments();
        });
    });

    // --- API Interactions ---

    async function fetchSearchData() {
        try {
            const res = await fetch('/api/search-data');
            searchData = await res.json();
        } catch (err) {
            console.error("Error fetching search data:", err);
            addMessage("Error connecting to server. Please ensure the backend is running.", 'bot');
        }
    }

    async function fetchContacts() {
        try {
            const res = await fetch('/api/contacts');
            contactsList = await res.json();
            renderContacts();
        } catch (err) { console.error(err); }
    }

    async function fetchTasks() {
        try {
            const res = await fetch('/api/tasks');
            myTasks = await res.json();
            renderTasks();
        } catch (err) { console.error(err); }
    }

    async function fetchDocuments() {
        try {
            const res = await fetch('/api/documents');
            myDocuments = await res.json();
            renderDocuments();
        } catch (err) { console.error(err); }
    }

    // --- Chat Logic ---
    userInput.focus();

    window.handleChatSubmit = function (event) {
        event.preventDefault();
        const message = userInput.value.trim();
        if (!message) return;

        addMessage(message, 'user');
        userInput.value = '';

        setTimeout(() => {
            processUserMessage(message);
        }, 600);
    };

    window.quickAsk = function (question) {
        userInput.value = question;
        handleChatSubmit(new Event('submit'));
    };

    function addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        messageDiv.innerHTML = `
            <div class="message-content">
                ${content}
            </div>
            <div class="message-time">${time}</div>
        `;

        chatHistory.appendChild(messageDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function processUserMessage(message) {
        const lowerMsg = message.toLowerCase();
        let response = "";

        // 1. Search Contacts
        const foundContacts = searchData.contacts.filter(c =>
            (c.keywords && c.keywords.some(k => lowerMsg.includes(k))) ||
            c.name.toLowerCase().includes(lowerMsg) ||
            c.role.toLowerCase().includes(lowerMsg)
        );

        if (foundContacts.length > 0) {
            response += `<p>Here is what I found in our directory:</p>`;
            foundContacts.forEach(contact => {
                response += `
                    <div style="background: white; border: 1px solid #e5e7eb; border-radius: 0.75rem; padding: 1rem; margin-top: 0.5rem; display: flex; gap: 1rem; align-items: flex-start;">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background-color: #e0e7ff; color: #6366f1; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
                            <i class="fa-solid fa-user"></i>
                        </div>
                        <div>
                            <h3 style="font-size: 1rem; margin-bottom: 0.25rem;">${contact.name}</h3>
                            <p style="font-size: 0.85rem; color: #6b7280; margin-bottom: 0.25rem;"><strong>${contact.role}</strong> | ${contact.department}</p>
                            <p style="font-size: 0.85rem;"><i class="fa-solid fa-envelope"></i> ${contact.email}</p>
                        </div>
                    </div>
                `;
            });
            addMessage(response, 'bot');
            return;
        }

        // 2. Search Processes
        const foundProcesses = searchData.processes.filter(p =>
            (p.keywords && p.keywords.some(k => lowerMsg.includes(k))) ||
            p.title.toLowerCase().includes(lowerMsg)
        );

        if (foundProcesses.length > 0) {
            response += `<p>I found some information regarding that:</p>`;
            foundProcesses.forEach(proc => {
                response += `
                    <div style="margin-top: 10px; background: rgba(99, 102, 241, 0.05); padding: 15px; border-radius: 8px; border-left: 3px solid #6366f1;">
                        <strong>${proc.title}</strong>
                        <p style="margin-top: 5px;">${proc.content}</p>
                    </div>
                `;
            });
            addMessage(response, 'bot');
            return;
        }

        // 3. Search FAQs
        const foundFaq = searchData.faqs.find(f =>
            (f.keywords && f.keywords.some(k => lowerMsg.includes(k)))
        );

        if (foundFaq) {
            addMessage(foundFaq.answer, 'bot');
            return;
        }

        // 4. Fallback
        const fallbackResponses = [
            "I'm not sure about that. Try asking about specific contacts or processes.",
            "I didn't quite catch that. Try 'Who is the CEO?' or 'Travel Policy'.",
            "I'm still learning! Please try standard queries like 'HR Contact' or 'Reset Password'."
        ];
        addMessage(fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)], 'bot');
    }

    // --- Contact Management Logic ---
    function renderContacts() {
        contactsGrid.innerHTML = contactsList.map(contact => `
            <div class="contact-card-view">
                <div class="avatar-lg">${contact.name.split(' ').map(n => n[0]).join('')}</div>
                <h3>${contact.name}</h3>
                <p>${contact.role}</p>
                <p style="margin-bottom: 1rem;">${contact.department}</p>
                <div class="contact-actions">
                    <button class="icon-btn" title="Email"><i class="fa-solid fa-envelope"></i></button>
                    <button class="icon-btn" title="Call"><i class="fa-solid fa-phone"></i></button>
                    <button class="icon-btn" title="Message"><i class="fa-regular fa-comment"></i></button>
                </div>
            </div>
        `).join('');
    }

    window.openModal = function (modalId) {
        document.getElementById(modalId).style.display = 'flex';
    }

    window.closeModal = function (modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    window.handleAddContact = async function (event) {
        event.preventDefault();
        const newContact = {
            name: document.getElementById('contact-name').value,
            role: document.getElementById('contact-role').value,
            department: document.getElementById('contact-dept').value,
            email: document.getElementById('contact-email').value,
            phone: document.getElementById('contact-phone').value
        };

        try {
            const res = await fetch('/api/contacts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newContact)
            });

            if (res.ok) {
                closeModal('add-contact-modal');
                document.getElementById('add-contact-form').reset();
                if (document.getElementById('contacts-view').classList.contains('active')) {
                    fetchContacts();
                    // Also refresh search data
                    fetchSearchData();
                }
                alert('Contact added successfully!');
            }
        } catch (err) {
            console.error(err);
            alert('Failed to add contact');
        }
    }

    // --- Task Manager Logic ---
    function renderTasks() {
        taskList.innerHTML = "";
        myTasks.forEach((task) => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <div class="task-content">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id}, ${!task.completed})">
                    <span class="task-text">${task.text}</span>
                </div>
                <button class="delete-task-btn" onclick="deleteTask(${task.id})"><i class="fa-solid fa-trash"></i></button>
            `;
            taskList.appendChild(li);
        });
    }

    window.addTask = async function () {
        const text = taskInput.value.trim();
        if (!text) return;

        try {
            const res = await fetch('/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            if (res.ok) {
                taskInput.value = '';
                fetchTasks();
            }
        } catch (err) { console.error(err); }
    }

    // Add event listener for Enter key on task input
    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            window.addTask();
        }
    });

    window.toggleTask = async function (id, completed) {
        try {
            const res = await fetch(`/api/tasks/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completed })
            });
            if (res.ok) fetchTasks();
        } catch (err) { console.error(err); }
    }

    window.deleteTask = async function (id) {
        try {
            const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
            if (res.ok) fetchTasks();
        } catch (err) { console.error(err); }
    }

    // --- Document Logic ---
    function renderDocuments() {
        documentsList.innerHTML = myDocuments.map(doc => {
            let iconClass = 'fa-file';
            let colorClass = '';

            if (doc.type === 'pdf') { iconClass = 'fa-file-pdf'; colorClass = 'pdf'; }
            else if (doc.type === 'doc' || doc.type === 'docx') { iconClass = 'fa-file-word'; colorClass = 'doc'; }
            else if (doc.type === 'xls' || doc.type === 'xlsx') { iconClass = 'fa-file-excel'; colorClass = 'xls'; }
            else if (doc.type === 'ppt' || doc.type === 'pptx') { iconClass = 'fa-file-powerpoint'; colorClass = 'ppt'; }
            else if (doc.type === 'image') { iconClass = 'fa-file-image'; colorClass = 'doc'; }

            return `
            <div class="doc-card">
                <i class="fa-regular ${iconClass} doc-icon ${colorClass}"></i>
                <div class="doc-name">${doc.name}</div>
                <div class="doc-meta">${doc.size} • ${doc.date}</div>
            </div>
            `;
        }).join('');
    }

    window.triggerFileUpload = function () {
        document.getElementById('file-upload-input').click();
    }

    window.handleFileUpload = async function (event) {
        const file = event.target.files[0];
        if (!file) return;

        // Mock upload - just sending metadata
        const newDocMeta = {
            name: file.name,
            type: file.name.split('.').pop(),
            size: (file.size / 1024 / 1024).toFixed(2) + " MB"
        };

        try {
            const res = await fetch('/api/documents', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newDocMeta)
            });
            if (res.ok) {
                fetchDocuments();
                alert(`File "${file.name}" uploaded successfully!`);
            }
        } catch (err) { console.error(err); }
    }

    // Close modal on outside click
    window.onclick = function (event) {
        const modal = document.getElementById('add-contact-modal');
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});
