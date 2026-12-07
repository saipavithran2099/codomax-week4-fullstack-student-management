import React, { useEffect, useState } from "react";
import { DEPARTMENTS, validateStudentForm } from "../utils/validation";

const EMPTY_FORM = {
  rollNumber: "",
  fullName: "",
  email: "",
  phone: "",
  department: "",
  semester: "1",
  cgpa: "",
  status: "Active",
};

export default function StudentForm({
  editingStudent,
  onSaveStudent,
  onCancelEdit,
  isSubmitting,
  serverError,
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        rollNumber: editingStudent.rollNumber || "",
        fullName: editingStudent.fullName || "",
        email: editingStudent.email || "",
        phone: editingStudent.phone || "",
        department: editingStudent.department || "",
        semester: String(editingStudent.semester ?? "1"),
        cgpa: String(editingStudent.cgpa ?? ""),
        status: editingStudent.status || "Active",
      });
      setErrors({});
      setTouched({});
    } else {
      setFormData(EMPTY_FORM);
      setErrors({});
      setTouched({});
    }
  }, [editingStudent]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextData = { ...formData, [name]: value };
    setFormData(nextData);

    if (touched[name]) {
      const nextErrors = validateStudentForm(nextData);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateStudentForm(formData);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const allTouched = Object.keys(EMPTY_FORM).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(allTouched);

    const validationErrors = validateStudentForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const ok = await onSaveStudent({
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      department: formData.department,
      semester: Number(formData.semester),
      cgpa: Number(Number(formData.cgpa).toFixed(2)),
      status: formData.status,
    });

    if (ok && !editingStudent) {
      setFormData(EMPTY_FORM);
      setTouched({});
      setErrors({});
    }
  };

  const isEditing = Boolean(editingStudent);

  return (
    <section className="card form-card" aria-labelledby="formHeading">
      <div className="card-header">
        <div>
          <span className="eyebrow">{isEditing ? "Update Record" : "Create Record"}</span>
          <h2 id="formHeading">
            {isEditing ? "Edit Student Details" : "Register New Student"}
          </h2>
        </div>
        {isEditing && (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onCancelEdit}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
      </div>

      {serverError && (
        <div className="inline-alert" role="alert">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="student-form">
        <div className="form-row">
          <div className="field">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g., CS2026045"
              value={formData.rollNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.rollNumber ? "input-error" : ""}
            />
            {errors.rollNumber && <small className="error-text">{errors.rollNumber}</small>}
          </div>

          <div className="field">
            <label htmlFor="fullName">Full Name *</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="e.g., Meenakshi Sundaram"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.fullName ? "input-error" : ""}
            />
            {errors.fullName && <small className="error-text">{errors.fullName}</small>}
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="student@college.edu"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <small className="error-text">{errors.email}</small>}
          </div>

          <div className="field">
            <label htmlFor="phone">Phone (10 digits) *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="9876543210"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.phone ? "input-error" : ""}
            />
            {errors.phone && <small className="error-text">{errors.phone}</small>}
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.department ? "input-error" : ""}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && <small className="error-text">{errors.department}</small>}
          </div>

          <div className="field">
            <label htmlFor="semester">Semester (1–8) *</label>
            <select
              id="semester"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.semester ? "input-error" : ""}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>
            {errors.semester && <small className="error-text">{errors.semester}</small>}
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="cgpa">CGPA (0–10) *</label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              placeholder="e.g., 8.95"
              value={formData.cgpa}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.cgpa ? "input-error" : ""}
            />
            {errors.cgpa && <small className="error-text">{errors.cgpa}</small>}
          </div>

          <div className="field">
            <label htmlFor="status">Academic Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Graduating">Graduating</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving to Server..."
            : isEditing
            ? "Update Student Record"
            : "Register Student"}
        </button>
      </form>
    </section>
  );
}
