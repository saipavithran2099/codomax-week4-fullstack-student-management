import React from "react";

export default function StudentDetailModal({ student, onClose, onEdit }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="eyebrow">Database Record #{student.id}</span>
            <h3>{student.fullName}</h3>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>

        <dl className="detail-grid">
          <div>
            <dt>Roll Number</dt>
            <dd>{student.rollNumber}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{student.status}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{student.email}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{student.phone}</dd>
          </div>
          <div>
            <dt>Department</dt>
            <dd>{student.department}</dd>
          </div>
          <div>
            <dt>Semester &amp; CGPA</dt>
            <dd>
              Semester {student.semester} • {Number(student.cgpa).toFixed(2)}
            </dd>
          </div>
        </dl>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              onEdit(student);
              onClose();
            }}
          >
            Edit Student
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
