import React from "react";

export default function ConfirmModal({ student, isDeleting, onConfirm, onCancel }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onCancel}>
      <div className="modal-card modal-sm" onClick={(e) => e.stopPropagation()}>
        <h3>Delete Student Record?</h3>
        <p className="confirm-copy">
          Are you sure you want to permanently remove <strong>{student.fullName}</strong> (
          <code>{student.rollNumber}</code>) from the database?
        </p>
        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onConfirm(student.id)}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete Record"}
          </button>
        </div>
      </div>
    </div>
  );
}
