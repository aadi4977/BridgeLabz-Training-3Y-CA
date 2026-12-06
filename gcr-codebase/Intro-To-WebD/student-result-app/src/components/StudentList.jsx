import { useState } from 'react';

const PAGE_SIZE = 5;

export default function StudentList({
  students,
  hasLoaded,
  isLoading,
  onLoadStudents,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
  onViewDetails,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState('ALL');
  const [gradeFilter, setGradeFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);

  const uniqueSections = Array.from(
    new Set(students.map((s) => String(s.section).toUpperCase()))
  ).sort();

  const uniqueGrades = Array.from(
    new Set(students.map((s) => String(s.grade).toUpperCase()))
  ).sort();

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    const matchesSection =
      sectionFilter === 'ALL' ||
      String(student.section).toUpperCase() === sectionFilter;
    const matchesGrade =
      gradeFilter === 'ALL' ||
      String(student.grade).toUpperCase() === gradeFilter;
    return matchesSearch && matchesSection && matchesGrade;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'marks' || sortBy === 'id') {
      comparison = Number(a[sortBy]) - Number(b[sortBy]);
    } else {
      comparison = String(a[sortBy]).localeCompare(String(b[sortBy]));
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const totalPages = Math.max(1, Math.ceil(sortedStudents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedStudents = sortedStudents.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  // Summary metrics for loaded students
  const totalCount = students.length;
  const averageMarks =
    totalCount > 0
      ? (
          students.reduce((sum, s) => sum + Number(s.marks), 0) / totalCount
        ).toFixed(1)
      : '0.0';
  const highestMarks =
    totalCount > 0 ? Math.max(...students.map((s) => Number(s.marks))) : 0;
  const passCount = students.filter((s) => Number(s.marks) >= 40).length;

  function handleSearchChange(e) {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  }

  function handleSectionChange(e) {
    setSectionFilter(e.target.value);
    setCurrentPage(1);
  }

  function handleGradeChange(e) {
    setGradeFilter(e.target.value);
    setCurrentPage(1);
  }

  function handleSortChange(field) {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setSectionFilter('ALL');
    setGradeFilter('ALL');
    setSortBy('id');
    setSortOrder('asc');
    setCurrentPage(1);
  }

  function getGradeClass(grade) {
    const g = String(grade).toUpperCase();
    if (g === 'A+' || g === 'A') return 'grade-badge grade-high';
    if (g === 'B' || g === 'C') return 'grade-badge grade-mid';
    return 'grade-badge grade-low';
  }

  return (
    <section className="card" aria-labelledby="student-list-heading">
      <div className="toolbar">
        <div>
          <h2 id="student-list-heading">Student Results</h2>
          <p className="subtitle">
            Click &ldquo;Load Students&rdquo; to fetch the latest records from
            JSON Server.
          </p>
        </div>

        <div className="toolbar-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onLoadStudents}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Load Students'}
          </button>
          <button
            type="button"
            className="btn btn-accent"
            onClick={onAddStudent}
            disabled={isLoading}
          >
            + Add Student
          </button>
        </div>
      </div>

      {hasLoaded && totalCount > 0 && (
        <div className="stats-grid" aria-label="Result summary">
          <div className="stat-card">
            <span className="stat-label">Total Students</span>
            <strong className="stat-value">{totalCount}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Average Marks</span>
            <strong className="stat-value">{averageMarks}%</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Highest Marks</span>
            <strong className="stat-value">{highestMarks}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Passed (&ge;40)</span>
            <strong className="stat-value">
              {passCount} / {totalCount}
            </strong>
          </div>
        </div>
      )}

      {hasLoaded && totalCount > 0 && (
        <search>
          <div className="filters-bar">
            <div className="filter-group filter-search">
              <label htmlFor="search-name">Search by Name</label>
              <input
                id="search-name"
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Type student name..."
                autoComplete="off"
              />
            </div>

            <div className="filter-group">
              <label htmlFor="filter-section">Section</label>
              <select
                id="filter-section"
                value={sectionFilter}
                onChange={handleSectionChange}
              >
                <option value="ALL">All Sections</option>
                {uniqueSections.map((sec) => (
                  <option key={sec} value={sec}>
                    Section {sec}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-grade">Grade</label>
              <select
                id="filter-grade"
                value={gradeFilter}
                onChange={handleGradeChange}
              >
                <option value="ALL">All Grades</option>
                {uniqueGrades.map((gr) => (
                  <option key={gr} value={gr}>
                    Grade {gr}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group filter-reset">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleResetFilters}
              >
                Reset
              </button>
            </div>
          </div>
        </search>
      )}

      {!hasLoaded ? (
        <div className="empty-state">
          <p className="empty-title">No data loaded yet</p>
          <p className="empty-desc">
            Press the <strong>Load Students</strong> button above to retrieve
            student records from the database.
          </p>
        </div>
      ) : sortedStudents.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">No matching students found</p>
          <p className="empty-desc">
            {totalCount === 0
              ? 'The database is currently empty. Click "+ Add Student" to create a record.'
              : 'Try clearing your search or filter criteria.'}
          </p>
        </div>
      ) : (
        <>
          <div
            tabIndex="0"
            role="region"
            aria-labelledby="student-table-caption"
            className="table-wrapper"
          >
            <table className="student-table">
              <caption id="student-table-caption" className="visually-hidden">
                List of student results with marks, grade, and actions
              </caption>
              <thead>
                <tr>
                  <th>
                    <button
                      type="button"
                      className="sort-btn"
                      onClick={() => handleSortChange('name')}
                    >
                      Name{' '}
                      {sortBy === 'name'
                        ? sortOrder === 'asc'
                          ? '▲'
                          : '▼'
                        : '⇅'}
                    </button>
                  </th>
                  <th>
                    <button
                      type="button"
                      className="sort-btn"
                      onClick={() => handleSortChange('section')}
                    >
                      Section{' '}
                      {sortBy === 'section'
                        ? sortOrder === 'asc'
                          ? '▲'
                          : '▼'
                        : '⇅'}
                    </button>
                  </th>
                  <th>
                    <button
                      type="button"
                      className="sort-btn"
                      onClick={() => handleSortChange('marks')}
                    >
                      Marks{' '}
                      {sortBy === 'marks'
                        ? sortOrder === 'asc'
                          ? '▲'
                          : '▼'
                        : '⇅'}
                    </button>
                  </th>
                  <th>Grade</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.map((student) => (
                  <tr key={student.id}>
                    <th scope="row" className="student-name-cell">
                      {student.name}
                    </th>
                    <td data-label="Section">Section {student.section}</td>
                    <td data-label="Marks">{student.marks} / 100</td>
                    <td data-label="Grade">
                      <span className={getGradeClass(student.grade)}>
                        {student.grade}
                      </span>
                    </td>
                    <td data-label="Actions" className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-sm btn-info"
                        onClick={() => onViewDetails(student)}
                        disabled={isLoading}
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-warning"
                        onClick={() => onEditStudent(student)}
                        disabled={isLoading}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => onDeleteStudent(student)}
                        disabled={isLoading}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination-bar" aria-label="Table pagination">
            <span className="pagination-info">
              Showing {startIndex + 1}&ndash;
              {Math.min(startIndex + PAGE_SIZE, sortedStudents.length)} of{' '}
              {sortedStudents.length} students
            </span>
            <div className="pagination-controls">
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage <= 1}
              >
                Previous
              </button>
              <span className="page-indicator">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={safePage >= totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
