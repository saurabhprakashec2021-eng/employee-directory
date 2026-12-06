const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory employee data
const employees = [
  { id: 1, name: 'Aarav Sharma', department: 'Engineering' },
  { id: 2, name: 'Priya Nair', department: 'Product Management' },
  { id: 3, name: 'Rohan Verma', department: 'DevOps & Infrastructure' }
];

// Home route
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Employee Directory</title>
      <link rel="stylesheet" href="/styles.css" />
    </head>
    <body>
      <header>
        <h1>Employee Directory</h1>
      </header>
      <nav>
        <a href="/">Home</a>
        <a href="/employees">View Employees</a>
      </nav>
      <div class="card">
        <h2>Welcome</h2>
        <p>Browse team members and departments across the organization.</p>
        <p><a href="/employees">Go to Employee List →</a></p>
      </div>
    </body>
    </html>
  `);
});

// Employee listing route
app.get('/employees', (req, res) => {
  const rows = employees
    .map(emp => `<tr><td>${emp.id}</td><td>${emp.name}</td><td>${emp.department}</td></tr>`)
    .join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Employees | Employee Directory</title>
      <link rel="stylesheet" href="/styles.css" />
    </head>
    <body>
      <header>
        <h1>Employee Directory</h1>
      </header>
      <nav>
        <a href="/">Home</a>
        <a href="/employees">View Employees</a>
      </nav>
      <div class="card">
        <h2>Current Employees (${employees.length})</h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Department</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
