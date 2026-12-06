import { useState } from 'react';
import StudentList from './components/StudentList.jsx';
import StudentForm from './components/StudentForm.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from './services/studentService.js';

export default function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState('list'); // 'list' | 'add' | 'edit' | 'details'
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasLoaded, setHasLoaded] = useState(false);

  async function handleLoadStudents() {
    setIsLoading(true);
    setError('');
    try {
      const data = await getAllStudents();
      setStudents(data);
      setHasLoaded(true);
    } catch (err) {
      setError(
        'Could not connect to JSON Server. Make sure it is running on http://localhost:3001 (run "npm run server").'
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleAddClick() {
    setSelectedStudent(null);
    setError('');
    setMode('add');
  }

  function handleEditClick(student) {
    setSelectedStudent(student);
    setError('');
    setMode('edit');
  }

  function handleViewDetails(student) {
    setSelectedStudent(student);
    setError('');
    setMode('details');
  }

  async function handleDeleteStudent(student) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${student.name}"?`
    );
    if (!confirmed) return;

    setIsLoading(true);
    setError('');
    try {
      await deleteStudent(student.id);
      alert(
        `Student "${student.name}" deleted successfully! Click "Load Students" to refresh the list.`
      );
    } catch (err) {
      setError(`Failed to delete student: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleFormSubmit(studentData) {
    setIsLoading(true);
    setError('');
    try {
      if (mode === 'add') {
        await addStudent(studentData);
        alert(
          'Student added successfully! Click "Load Students" to refresh the list.'
        );
      } else if (mode === 'edit' && selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        alert(
          'Student updated successfully! Click "Load Students" to refresh the list.'
        );
      }
      setSelectedStudent(null);
      setMode('list');
    } catch (err) {
      setError(`Failed to save student: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  function handleBackToList() {
    setSelectedStudent(null);
    setError('');
    setMode('list');
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div>
            <p className="eyebrow">Academic Records Portal</p>
            <h1>Student Result Management System</h1>
          </div>
          <div className="header-badge" aria-label="Current view">
            {mode === 'list' && 'Directory View'}
            {mode === 'add' && 'New Record'}
            {mode === 'edit' && 'Edit Record'}
            {mode === 'details' && 'Result Sheet'}
          </div>
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="alert-banner" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="alert-close"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {mode === 'list' && (
          <StudentList
            students={students}
            hasLoaded={hasLoaded}
            isLoading={isLoading}
            onLoadStudents={handleLoadStudents}
            onAddStudent={handleAddClick}
            onEditStudent={handleEditClick}
            onDeleteStudent={handleDeleteStudent}
            onViewDetails={handleViewDetails}
          />
        )}

        {(mode === 'add' || mode === 'edit') && (
          <StudentForm
            key={mode === 'edit' && selectedStudent ? selectedStudent.id : 'add'}
            mode={mode}
            initialData={selectedStudent}
            isLoading={isLoading}
            onSubmit={handleFormSubmit}
            onCancel={handleBackToList}
          />
        )}

        {mode === 'details' && selectedStudent && (
          <StudentDetails
            student={selectedStudent}
            onBack={handleBackToList}
            onEdit={() => handleEditClick(selectedStudent)}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Student Result Management System &bull; React + JSON Server</p>
      </footer>
    </div>
  );
}
