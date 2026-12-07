import test from "node:test";
import assert from "node:assert/strict";
import { validateStudentForm } from "./validation.js";

test("validates complete student payload with zero errors", () => {
  const errors = validateStudentForm({
    rollNumber: "CS2026001",
    fullName: "Saipavithran MD",
    email: "sai@college.edu",
    phone: "9876543210",
    department: "Computer Science",
    semester: 6,
    cgpa: 9.1,
  });
  assert.deepEqual(errors, {});
});

test("rejects malformed rollNumber, email, phone, and CGPA", () => {
  const errors = validateStudentForm({
    rollNumber: "A!",
    fullName: "Al",
    email: "bad-email",
    phone: "12345",
    department: "",
    semester: 10,
    cgpa: 11.5,
  });
  assert.ok(errors.rollNumber);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.department);
  assert.ok(errors.semester);
  assert.ok(errors.cgpa);
});
