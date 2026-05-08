const express=require('express');
const app=express();
const PORT=3000;

// Middleware to read JSON from requests
app.use(express.json());

// 1. Simple GET route
app.get('/status', (req, res) => {
  res.json({ status: 'ok' });
});

// 2. GET with parameter
app.get('/users/:id', (req, res) => {
  const id = req.params.id;
  res.json({ id, name: 'Demo User' });
});

// 3. POST route to create user
app.post('/users', (req, res) => {
  const user = req.body;
  user.id = Date.now(); // fake ID
  res.status(201).json(user);
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});



// PUT: update user
app.put('/users/:id', (req, res) => {
  const id = req.params.id;
  const updatedUser = req.body;
  updatedUser.id = id;
  res.json(updatedUser); // 200 OK
});

// DELETE: remove user
app.delete('/users/:id', (req, res) => {
  const id = req.params.id;
  res.status(204).send(); // 204 No Content
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
