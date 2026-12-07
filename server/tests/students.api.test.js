import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";
import { createMemoryStudentRepository } from "../src/repositories/memoryStudentRepository.js";

test("Week 4 Full Stack REST API lifecycle", async (t) => {
  const app = createApp(createMemoryStudentRepository(false), { serveClient: false });
  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}/api`;

  t.after(() => server.close());

  await t.test("GET /api/health confirms storage connectivity", async () => {
    const res = await fetch(`${baseUrl}/health`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.success, true);
  });

  let createdId;

  await t.test("POST /api/students creates a new student", async () => {
    const res = await fetch(`${baseUrl}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rollNumber: "CS2026111",
        fullName: "Saipavithran MD",
        email: "sai.full@college.edu",
        phone: "9876543210",
        department: "Computer Science",
        semester: 6,
        cgpa: 9.15,
        status: "Active",
      }),
    });
    const body = await res.json();
    assert.equal(res.status, 201);
    assert.equal(body.data.rollNumber, "CS2026111");
    createdId = body.data.id;
  });

  await t.test("POST /api/students prevents duplicate roll numbers", async () => {
    const res = await fetch(`${baseUrl}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rollNumber: "CS2026111",
        fullName: "Duplicate Roll",
        email: "dup@college.edu",
        phone: "9123456789",
        department: "Computer Science",
        semester: 4,
        cgpa: 8.2,
      }),
    });
    assert.equal(res.status, 409);
  });

  await t.test("GET /api/students supports search, department filter, and sort", async () => {
    await fetch(`${baseUrl}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rollNumber: "IT2026222",
        fullName: "Aarav Menon",
        email: "aarav@college.edu",
        phone: "9988776655",
        department: "Information Technology",
        semester: 5,
        cgpa: 9.5,
      }),
    });

    const searchRes = await fetch(`${baseUrl}/students?search=Aarav&department=Information%20Technology`);
    const searchBody = await searchRes.json();
    assert.equal(searchRes.status, 200);
    assert.equal(searchBody.count, 1);
    assert.equal(searchBody.data[0].rollNumber, "IT2026222");

    const sortRes = await fetch(`${baseUrl}/students?sort=cgpa`);
    const sortBody = await sortRes.json();
    assert.equal(sortBody.data[0].rollNumber, "IT2026222");
  });

  await t.test("PUT /api/students/:id updates an existing student", async () => {
    const res = await fetch(`${baseUrl}/students/${createdId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rollNumber: "CS2026111",
        fullName: "Saipavithran MD",
        email: "sai.full@college.edu",
        phone: "9876543210",
        department: "Computer Science",
        semester: 7,
        cgpa: 9.3,
        status: "Graduating",
      }),
    });
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.data.semester, 7);
    assert.equal(body.data.status, "Graduating");
  });

  await t.test("DELETE /api/students/:id removes student record", async () => {
    const res = await fetch(`${baseUrl}/students/${createdId}`, { method: "DELETE" });
    assert.equal(res.status, 200);

    const checkRes = await fetch(`${baseUrl}/students/${createdId}`);
    assert.equal(checkRes.status, 404);
  });
});
