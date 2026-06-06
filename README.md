# Expense Management System

## Overview

The Expense Management System is a simple web application developed to help users submit and manage reimbursement claims. The application allows users to record expenses, track their status, and manage the approval workflow in an organized manner.

The project simulates a real-world expense reimbursement process where employees can submit expenses and managers can review and update their status.

## Features

### Expense Submission

Users can create a new expense claim by providing:

* Date
* Expense Category
* Amount
* Description
* Optional receipt or bill upload

### Expense Tracking

All submitted expenses are displayed in a table containing:

* Date
* Category
* Amount
* Status

### Expense Workflow

Each expense follows a simple workflow with the following statuses:

* Draft
* Submitted
* Approved
* Rejected

Users can update the status directly from the expense list.

### Validation

The application performs basic validation before saving an expense:

* All fields except receipt upload are mandatory
* Amount must be a valid numeric value

---

## Technologies Used

### Frontend

* React.js
* Axios
* HTML5
* CSS3

### Backend

* Node.js
* Express.js
* Multer (for file uploads)
* CORS

---

## Project Structure

```text
ExpenseManagementSystem
│
├── backend
│   ├── server.js
│   ├── package.json
│   └── uploads
│
└── frontend
    ├── src
    │   ├── App.js
    │   ├── App.css
    │   ├── ExpenseForm.js
    │   ├── ExpenseList.js
    │   ├── index.js
    │   └── index.css
    │
    ├── package.json
    └── public
```

---

## Installation and Setup

### Clone the Repository

```bash
git clone <repository-url>
```

### Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install required packages:

```bash
npm install express cors multer
```

Start the backend server:

```bash
node server.js
```

The backend server will run on:

```text
http://localhost:5000
```

### Frontend Setup

Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
npm install axios
```

Start the React application:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

---

## API Endpoints

### Get All Expenses

```http
GET /expenses
```

Returns a list of all submitted expenses.

### Create a New Expense

```http
POST /expenses
```

Creates a new expense record after validation.

### Update Expense Status

```http
PUT /expenses/:id/status
```

Updates the status of an existing expense.

---

## Application Workflow

1. The user fills out the expense submission form.
2. The frontend sends the data to the backend using Axios.
3. The backend validates the request.
4. The expense is stored in memory.
5. The expense appears in the expense list.
6. The user can update the expense status as required.
7. The list refreshes automatically to reflect changes.

---

## Limitations

Currently, the application uses in-memory storage:

```javascript
let expenses = [];
```

This means that all data will be lost when the server is restarted.

For a production-ready version, a database such as MongoDB or MySQL should be used for persistent storage.

---

## Future Enhancements

Possible improvements include:

* Database integration (MongoDB/MySQL)
* User authentication and authorization
* Search and filtering functionality
* Expense reports and analytics
* Receipt preview and download
* Role-based approval workflows

---

## Conclusion

This project demonstrates the implementation of a basic Expense Management System using React and Node.js. It covers important full-stack development concepts such as form handling, API integration, file uploads, validation, state management, and workflow processing.
