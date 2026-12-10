const express = require('express');
const path = require('path');
const pkg = require('./package.json');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const APP_NAME = 'Employee Directory';
const APP_VERSION = pkg.version || '1.0.0';

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const employees = [
  { id: 1, name: 'Aarav Sharma', department: 'Engineering' },
  { id: 2, name: 'Priya Nair', department: 'Product Management' },
  { id: 3, name: 'Rohan Verma', department: 'DevOps & Infrastructure' }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"');
}

function renderEmployeesPage(errorMessage = '') {
  const rows = employees
    .map(emp => `<tr><td>${emp.id}</td><td>${escapeHtml(emp.name)}</td><td>${escapeHtml(emp.department)}</td></tr>`)
    .join('');

  const errorBanner = errorMessage ? `<div class="error">${escapeHtml(errorMessage)}</div>` : '';

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Employees | ${APP_NAME}</title>
      <link rel="stylesheet" href="/styles.css" />
    </head>
    <body>
      <header>
        <h1>${APP_NAME}</h1>
        <span>Release v${APP_VERSION}</span>
      </header>
      <nav>
        <a href="/">Home</a>
        <a href="/employees">VIEW EMPLOYEES</a>
      </nav>
      <div class="card">
        <h2>Add NEW EMPLOYEE</h2>
        ${errorBanner}
        <form action="/employees" method="POST">
          <input type="text" name="name" placeholder="Full Name" />
          <input type="text" name="department" placeholder="Department" />
          <button type="submit">Add Employee</button>
        </form>
      </div>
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
  `;
}

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>${APP_NAME}</title>
      <link rel="stylesheet" href="/styles.css" />
    </head>
    <body>
      <header>
        <h1>${APP_NAME}</h1>
        <span>Release v${APP_VERSION}</span>
      </header>
      <nav>
        <a href="/">Home</a>
        <a href="/employees">View Employees</a>
      </nav>
      <div class="card">
        <h2>Welcome to ${APP_NAME}</h2>
        <p>Browse team members and departments across the organization.</p>
        <p><strong>Application:</strong> ${APP_NAME} | <strong>Version:</strong> v${APP_VERSION}</p>
        <p><a href="/employees">Go to Employee List →</a></p>
      </div>
    </body>
    </html>
  `);
});

app.get('/employees', (req, res) => {
  res.send(renderEmployeesPage());
});

app.post('/employees', (req, res) => {
  const name = (req.body.name || '').trim();
  const department = (req.body.department || '').trim();

  if (!name || !department) {
    return res.status(400).send(renderEmployeesPage('Both Name and Department are required.'));
  }

  employees.push({
    id: employees.length + 1,
    name,
    department
  });

  res.redirect('/employees');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', app: APP_NAME, version: APP_VERSION });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
cat << 'EOF' > app.js
const express = require('express');
const path = require('path');
const pkg = require('./package.json');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const APP_NAME = 'Employee Directory';
const APP_VERSION = pkg.version || '1.0.0';

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const employees = [
  { id: 1, name: 'Aarav Sharma', department: 'Engineering' },
  { id: 2, name: 'Priya Nair', department: 'Product Management' },
  { id: 3, name: 'Rohan Verma', department: 'DevOps & Infrastructure' }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"');
}

function renderEmployeesPage(errorMessage = '') {
  const rows = employees
    .map(emp => `<tr><td>${emp.id}</td><td>${escapeHtml(emp.name)}</td><td>${escapeHtml(emp.department)}</td></tr>`)
    .join('');

  const errorBanner = errorMessage ? `<div class="error">${escapeHtml(errorMessage)}</div>` : '';

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Employees | ${APP_NAME}</title>
      <link rel="stylesheet" href="/styles.css" />
    </head>
    <body>
      <header>
        <h1>${APP_NAME}</h1>
        <span>Release v${APP_VERSION}</span>
      </header>
      <nav>
        <a href="/">Home</a>
        <a href="/employees">View Employees</a>
      </nav>
      <div class="card">
        <h2>Add New Employee</h2>
        ${errorBanner}
        <form action="/employees" method="POST">
          <input type="text" name="name" placeholder="Full Name" />
          <input type="text" name="department" placeholder="Department" />
          <button type="submit">Add Employee</button>
        </form>
      </div>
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
  `;
}

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>${APP_NAME}</title>
      <link rel="stylesheet" href="/styles.css" />
    </head>
    <body>
      <header>
        <h1>${APP_NAME}</h1>
        <span>Release v${APP_VERSION}</span>
      </header>
      <nav>
        <a href="/">Home</a>
        <a href="/employees">View Employees</a>
      </nav>
      <div class="card">
        <h2>Welcome to ${APP_NAME}</h2>
        <p>Browse team members and departments across the organization.</p>
        <p><strong>Application:</strong> ${APP_NAME} | <strong>Version:</strong> v${APP_VERSION}</p>
        <p><a href="/employees">Go to Employee List →</a></p>
      </div>
    </body>
    </html>
  `);
});

app.get('/employees', (req, res) => {
  res.send(renderEmployeesPage());
});

app.post('/employees', (req, res) => {
  const name = (req.body.name || '').trim();
  const department = (req.body.department || '').trim();

  if (!name || !department) {
    return res.status(400).send(renderEmployeesPage('Both Name and Department are required.'));
  }

  employees.push({
    id: employees.length + 1,
    name,
    department
  });

  res.redirect('/employees');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', app: APP_NAME, version: APP_VERSION });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
//This is the end 
