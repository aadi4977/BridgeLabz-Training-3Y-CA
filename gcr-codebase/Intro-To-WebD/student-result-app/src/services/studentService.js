const BASE_URL = 'http://localhost:3001/students';

/**
 * Checks HTTP response status and parses JSON payload.
 * @param {Response} response
 * @returns {Promise<any>}
 */
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status} (${response.statusText})`);
  }
  return response.json();
}

/**
 * Fetch all students from JSON Server (GET).
 * @returns {Promise<Array>}
 */
export async function getAllStudents() {
  const response = await fetch(BASE_URL);
  return handleResponse(response);
}

/**
 * Fetch a single student by ID (GET).
 * @param {number|string} id
 * @returns {Promise<Object>}
 */
export async function getStudentById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  return handleResponse(response);
}

/**
 * Create a new student record (POST).
 * @param {{ name: string, section: string, marks: number, grade: string }} studentData
 * @returns {Promise<Object>}
 */
export async function addStudent(studentData) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(studentData),
  });
  return handleResponse(response);
}

/**
 * Update an existing student record (PUT).
 * @param {number|string} id
 * @param {{ name: string, section: string, marks: number, grade: string }} studentData
 * @returns {Promise<Object>}
 */
export async function updateStudent(id, studentData) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(studentData),
  });
  return handleResponse(response);
}

/**
 * Delete a student record by ID (DELETE).
 * @param {number|string} id
 * @returns {Promise<Object>}
 */
export async function deleteStudent(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
