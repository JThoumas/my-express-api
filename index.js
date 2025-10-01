// 1. Import Express
const express = require('express');

// 2. Create an instance of the Express application
const app = express();

// 3. Middleware to parse incoming JSON requests
// This must be placed before you define your routes that need it.
app.use(express.json());

// 4. Define the port the server will run on
const PORT = process.env.PORT || 3000;

let users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
];

app.get('/hello', (req, res) => {
  res.json({ msg: "Hello World" });
});

// GET /users - Fetches all users
app.get('/users', (req, res) => {
    res.json(users);
});

// POST /users - Creates a new user
app.post('/users', (req, res) => {
    // Check if the name is provided in the request body
    if (!req.body.name) {
        return res.status(400).json({ error: 'Name is required' });
    }

    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: req.body.name 
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

// GET /users/:id - Fetches a single user by ID
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// PUT /users/:id - Updates a user by ID
app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex !== -1) {
        if (!req.body.name) {
            return res.status(400).json({ error: 'Name is required' });
        }
        users[userIndex].name = req.body.name;
        res.json(users[userIndex]);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// DELETE /users/:id - Deletes a user by ID
app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const initialLength = users.length;
    
    // Filter out the user to delete
    users = users.filter(u => u.id !== userId);

    if (users.length < initialLength) {
        res.status(204).send();
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});


// 6. Start the server and listen for incoming requests
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});