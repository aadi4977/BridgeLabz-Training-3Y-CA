import { useState } from 'react';

const GRADE_OPTIONS = ['A+', 'A', 'B', 'C', 'D', 'F'];

function calculateGradeFromMarks(marksValue) {
  const num = Number(marksValue);
  if (Number.isNaN(num)) return '';
  if (num >= 90) return 'A+';
  if (num >= 80) return 'A';
  if (num >= 70) return 'B';
  if (num >= 60) return 'C';
  if (num >= 40) return 'D';
  return 'F';
}

export default function StudentForm({
  mode,
  initialData,
  isLoading,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState(initialData ? initialData.name : '');
  const [section, setSection] = useState(
    initialData ? initialData.section : ''
  );
  const [marks, setMarks] = useState(
    initialData ? String(initialData.marks) : ''
  );
  const [grade, setGrade] = useState(initialData ? initialData.grade : '');
  const [errors, setErrors] = useState({});

  function validateField(field, value) {
    if (field === 'name') {
      if (!value.trim()) return 'Student name is required.';
      if (value.trim().length < 2)
        return 'Name must be at least 2 characters long.';
    }
    if (field === 'section') {
      if (!value.trim()) return 'Section is required (e.g., A, B, C).';
    }
    if (field === 'marks') {
      if (value === '' || value === null) return 'Marks are required.';
      const num = Number(value);
      if (Number.isNaN(num) || num < 0 || num > 100) {
        return 'Marks must be a number between 0 and 100.';
      }
    }
    if (field === 'grade') {
      if (!value.trim()) return 'Please select a grade.';
    }
    return '';
  }

  function handleBlur(field, value) {
    const message = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: message }));
  }

  function handleNameChange(e) {
    const val = e.target.value;
    setName(val);
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: '' }));
    }
  }

  function handleSectionChange(e) {
    const val = e.target.value;
    setSection(val);
    if (errors.section) {
      setErrors((prev) => ({ ...prev, section: '' }));
    }
  }

  function handleMarksChange(e) {
    const val = e.target.value;
    setMarks(val);
    if (errors.marks) {
      setErrors((prev) => ({ ...prev, marks: '' }));
    }
  }

  function handleGradeChange(e) {
    const val = e.target.value;
    setGrade(val);
    if (errors.grade) {
      setErrors((prev) => ({ ...prev, grade: '' }));
    }
  }

  function handleAutoGrade() {
    const marksErr = validateField('marks', marks);
    if (marksErr) {
      setErrors((prev) => ({ ...prev, marks: marksErr }));
      return;
    }
    const suggested = calculateGradeFromMarks(marks);
    setGrade(suggested);
    setErrors((prev) => ({ ...prev, grade: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {
      name: validateField('name', name),
      section: validateField('section', section),
      marks: validateField('marks', marks),
      grade: validateField('grade', grade),
    };

    const hasError = Object.values(newErrors).some((msg) => msg !== '');
    if (hasError) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: Number(marks),
      grade: grade.trim().toUpperCase(),
    });
  }

  const isEdit = mode === 'edit';

  return (
    <section className="card form-card" aria-labelledby="form-heading">
      <div className="form-header">
        <h2 id="form-heading">
          {isEdit ? 'Edit Student Result' : 'Add New Student'}
        </h2>
        <p className="subtitle">
          {isEdit
            ? 'Update the student details below and save your changes.'
            : 'Enter the student information to save a new result record.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate aria-labelledby="form-heading">
        <div className="form-group">
          <label htmlFor="student-name">
            Student Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="student-name"
            name="name"
            type="text"
            value={name}
            onChange={handleNameChange}
            onBlur={() => handleBlur('name', name)}
            placeholder="e.g., Aarav Sharma"
            required
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <span id="name-error" className="field-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="student-section">
            Section <span aria-hidden="true">*</span>
          </label>
          <input
            id="student-section"
            name="section"
            type="text"
            value={section}
            onChange={handleSectionChange}
            onBlur={() => handleBlur('section', section)}
            placeholder="e.g., A"
            maxLength={5}
            required
            aria-invalid={errors.section ? 'true' : 'false'}
            aria-describedby={errors.section ? 'section-error' : 'section-hint'}
          />
          <span id="section-hint" className="field-hint">
            Class section identifier (e.g., A, B, C)
          </span>
          {errors.section && (
            <span id="section-error" className="field-error" role="alert">
              {errors.section}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="student-marks">
            Marks (0 &ndash; 100) <span aria-hidden="true">*</span>
          </label>
          <input
            id="student-marks"
            name="marks"
            type="number"
            min="0"
            max="100"
            value={marks}
            onChange={handleMarksChange}
            onBlur={() => handleBlur('marks', marks)}
            placeholder="e.g., 88"
            required
            aria-invalid={errors.marks ? 'true' : 'false'}
            aria-describedby={errors.marks ? 'marks-error' : undefined}
          />
          {errors.marks && (
            <span id="marks-error" className="field-error" role="alert">
              {errors.marks}
            </span>
          )}
        </div>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="student-grade">
              Grade <span aria-hidden="true">*</span>
            </label>
            <button
              type="button"
              className="btn-link"
              onClick={handleAutoGrade}
            >
              Auto-fill from marks
            </button>
          </div>
          <select
            id="student-grade"
            name="grade"
            value={grade}
            onChange={handleGradeChange}
            onBlur={() => handleBlur('grade', grade)}
            required
            aria-invalid={errors.grade ? 'true' : 'false'}
            aria-describedby={errors.grade ? 'grade-error' : undefined}
          >
            <option value="">-- Select Grade --</option>
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.grade && (
            <span id="grade-error" className="field-error" role="alert">
              {errors.grade}
            </span>
          )}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
          >
            {isLoading
              ? 'Saving...'
              : isEdit
                ? 'Save Changes'
                : 'Add Student'}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
