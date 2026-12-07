export const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Artificial Intelligence & Data Science",
];

/**
 * Validates student form values before sending to the Express REST API.
 */
export function validateStudentForm(values) {
  const errors = {};

  const roll = (values.rollNumber || "").trim().toUpperCase();
  if (!roll) {
    errors.rollNumber = "Roll number is required.";
  } else if (!/^[A-Z0-9-]{4,20}$/.test(roll)) {
    errors.rollNumber = "Use 4–20 alphanumeric characters (e.g., CS2026001).";
  }

  const name = (values.fullName || "").trim();
  if (!name) {
    errors.fullName = "Full name is required.";
  } else if (name.length < 3 || name.length > 100) {
    errors.fullName = "Full name must be between 3 and 100 characters.";
  } else if (!/^[a-zA-Z\s.'-]+$/.test(name)) {
    errors.fullName = "Name can only contain letters, spaces, dots, or hyphens.";
  }

  const email = (values.email || "").trim().toLowerCase();
  if (!email) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const phone = (values.phone || "").trim();
  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!values.department) {
    errors.department = "Please select a department.";
  }

  const semester = Number(values.semester);
  if (!Number.isInteger(semester) || semester < 1 || semester > 8) {
    errors.semester = "Semester must be a whole number between 1 and 8.";
  }

  const cgpa = Number(values.cgpa);
  if (
    values.cgpa === "" ||
    values.cgpa === null ||
    values.cgpa === undefined ||
    Number.isNaN(cgpa) ||
    cgpa < 0 ||
    cgpa > 10
  ) {
    errors.cgpa = "CGPA must be between 0.0 and 10.0.";
  }

  return errors;
}
