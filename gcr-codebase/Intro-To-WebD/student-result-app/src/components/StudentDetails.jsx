export default function StudentDetails({ student, onBack, onEdit }) {
  const numericMarks = Number(student.marks);
  const isPass = numericMarks >= 40;
  const remarks =
    numericMarks >= 90
      ? 'Outstanding Distinction'
      : numericMarks >= 75
        ? 'First Class'
        : numericMarks >= 60
          ? 'Second Class'
          : isPass
            ? 'Pass'
            : 'Needs Improvement';

  return (
    <section className="card details-card" aria-labelledby="details-heading">
      <div className="details-header">
        <div>
          <p className="eyebrow">Official Result Summary</p>
          <h2 id="details-heading">{student.name}</h2>
        </div>
        <span
          className={`status-pill ${isPass ? 'status-pass' : 'status-fail'}`}
        >
          {isPass ? 'PASSED' : 'FAILED'}
        </span>
      </div>

      <dl className="details-grid">
        <div className="detail-item">
          <dt>Student ID</dt>
          <dd>#{student.id}</dd>
        </div>
        <div className="detail-item">
          <dt>Section</dt>
          <dd>Section {student.section}</dd>
        </div>
        <div className="detail-item">
          <dt>Marks Obtained</dt>
          <dd>{student.marks} / 100</dd>
        </div>
        <div className="detail-item">
          <dt>Grade Awarded</dt>
          <dd className="detail-grade">{student.grade}</dd>
        </div>
        <div className="detail-item detail-wide">
          <dt>Performance Standing</dt>
          <dd>{remarks}</dd>
        </div>
      </dl>

      <div className="progress-block" aria-label={`Score: ${numericMarks}%`}>
        <div className="progress-labels">
          <span>Score Percentage</span>
          <strong>{numericMarks}%</strong>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${Math.min(100, Math.max(0, numericMarks))}%` }}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-primary" onClick={onBack}>
          &larr; Back to List
        </button>
        <button type="button" className="btn btn-warning" onClick={onEdit}>
          Edit Student
        </button>
      </div>
    </section>
  );
}
