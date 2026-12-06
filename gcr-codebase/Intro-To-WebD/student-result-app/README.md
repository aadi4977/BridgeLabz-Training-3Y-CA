# Student Result Management System (`student-result-app`)

A React application for managing student results (**Name**, **Section**, **Marks**, **Grade**) using React components, `useState`, the Fetch API, and JSON Server.

## Folder Structure

```text
student-result-app/
├── db.json                        # JSON Server database (stores students)
├── public/
│   └── index.html                 # Static HTML template
├── src/
│   ├── components/
│   │   ├── StudentList.jsx        # Displays students table, search, filter, sort, pagination & actions
│   │   ├── StudentForm.jsx        # Add & Edit student form (useState only + validation)
│   │   └── StudentDetails.jsx     # Read-only detailed result view
│   ├── services/
│   │   └── studentService.js      # Fetch API CRUD calls (GET, POST, PUT, DELETE)
│   ├── App.jsx                    # Main state handling and view switching
│   ├── App.css                    # Responsive styling
│   └── index.js                   # React entry point
├── index.html                     # Vite entry HTML
├── vite.config.js                 # Vite configuration
└── package.json                   # Dependencies and scripts
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run both JSON Server (port `3001`) and the React app (port `3000`):
   ```bash
   npm start
   ```
   Or run them in separate terminals:
   ```bash
   npm run server
   npm run dev
   ```

3. Click **Load Students** in the UI to fetch student records from `http://localhost:3001/students`.
