const express = require('express');
const cors = require('cors');
const path = require('path');
const { getDb, saveDb } = require('./data/db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- API Endpoints ---

// Login API (Mock)
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    // Mock validation
    if (email && password === 'password') {
        res.json({
            success: true,
            user: {
                name: "Employee",
                email: email,
                role: "User",
                avatar: "EM"
            }
        });
    } else {
        res.status(401).json({ error: "Invalid credentials" });
    }
});

// Get All Data (for chat search)
app.get('/api/search-data', (req, res) => {
    const db = getDb();
    res.json({
        contacts: db.contacts,
        processes: db.processes,
        faqs: db.faqs
    });
});

// Contacts APIs
app.get('/api/contacts', (req, res) => {
    const db = getDb();
    res.json(db.contacts);
});

app.post('/api/contacts', (req, res) => {
    const db = getDb();
    const newContact = {
        id: Date.now(),
        ...req.body,
        keywords: [] // simplify for now
    };
    db.contacts.push(newContact);
    saveDb(db);
    res.json(newContact);
});

// Tasks APIs
app.get('/api/tasks', (req, res) => {
    const db = getDb();
    res.json(db.tasks);
});

app.post('/api/tasks', (req, res) => {
    const db = getDb();
    const newTask = {
        id: Date.now(),
        text: req.body.text,
        completed: false
    };
    db.tasks.push(newTask);
    saveDb(db);
    res.json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
    const db = getDb();
    const { id } = req.params;
    const taskIndex = db.tasks.findIndex(t => t.id == id);

    if (taskIndex > -1) {
        db.tasks[taskIndex].completed = req.body.completed;
        saveDb(db);
        res.json(db.tasks[taskIndex]);
    } else {
        res.status(404).json({ error: "Task not found" });
    }
});

app.delete('/api/tasks/:id', (req, res) => {
    const db = getDb();
    const { id } = req.params;
    db.tasks = db.tasks.filter(t => t.id != id);
    saveDb(db);
    res.json({ success: true });
});

// Documents APIs
app.get('/api/documents', (req, res) => {
    const db = getDb();
    res.json(db.documents);
});

app.post('/api/documents', (req, res) => {
    const db = getDb();
    const newDoc = {
        id: Date.now(),
        ...req.body,
        date: new Date().toISOString().split('T')[0]
    };
    db.documents.push(newDoc);
    saveDb(db);
    res.json(newDoc);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
