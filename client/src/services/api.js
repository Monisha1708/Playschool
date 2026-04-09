const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function getToken() {
  return localStorage.getItem('token') || '';
}

function authHeaders(extra) {
  const token = getToken();
  return {
    ...(extra || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function request(path, options) {
  const res = await fetch(`${API_URL}${path}`, options);
  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : await res.text();
  if (!res.ok) {
    const message = data && typeof data === 'object' && data.message ? data.message : 'Request failed';
    throw new Error(message);
  }
  return data;
}

export async function login({ email, password, username }) {
  const data = await request('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, username })
  });
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data;
}

export async function registerFirstAdmin({ username, email, password, fullName }) {
  const data = await request('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password, fullName, role: 'admin' })
  });
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data;
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export async function getMe() {
  return request('/api/auth/me', {
    headers: authHeaders()
  });
}

export async function getDashboardStats() {
  return request('/api/dashboard/stats', {
    headers: authHeaders()
  });
}

export async function getFaculties() {
  return request('/api/faculty', {
    headers: authHeaders()
  });
}

export async function getPublicFaculties() {
  return request('/api/faculty', {});
}

export async function createFaculty(formData) {
  return request('/api/faculty', {
    method: 'POST',
    headers: authHeaders(),
    body: formData
  });
}

export async function updateFaculty(id, formData) {
  return request(`/api/faculty/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: formData
  });
}

export async function deleteFaculty(id) {
  return request(`/api/faculty/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
}

// Gallery API functions
export async function getPublicGallery(category) {
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  return request(`/api/gallery${query}`, {});
}

export async function getGallery(category) {
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  return request(`/api/gallery/admin${query}`, {
    headers: authHeaders()
  });
}

export async function getGalleryCategories() {
  return request('/api/gallery/categories', {});
}

export async function createGalleryImage(formData) {
  return request('/api/gallery', {
    method: 'POST',
    headers: authHeaders(),
    body: formData
  });
}

export async function updateGalleryImage(id, formData) {
  return request(`/api/gallery/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: formData
  });
}

export async function deleteGalleryImage(id) {
  return request(`/api/gallery/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
}

export async function toggleGalleryImage(id) {
  return request(`/api/gallery/${id}/toggle`, {
    method: 'PUT',
    headers: authHeaders()
  });
}

export async function reorderGalleryImages(imageOrders) {
  return request('/api/gallery/reorder', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify({ imageOrders })
  });
}

// Curriculum API functions
export async function getCurriculum() {
  return request('/api/curriculum', {});
}

export async function updateCurriculum(curriculumData) {
  return request('/api/curriculum', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(curriculumData)
  });
}

export async function addCurriculumProgram(programData) {
  return request('/api/curriculum/programs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(programData)
  });
}

export async function updateCurriculumProgram(index, programData) {
  return request(`/api/curriculum/programs/${index}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(programData)
  });
}

export async function deleteCurriculumProgram(index) {
  return request(`/api/curriculum/programs/${index}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
}

// Admission Fees API functions
export async function getAdmissionFees() {
  return request('/api/admission-fees', {});
}

export async function updateAdmissionFees(feesData) {
  return request('/api/admission-fees', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(feesData)
  });
}

// Parent Corner API functions
export async function getParentCorner() {
  return request('/api/parent-corner', {});
}

export async function updateParentCorner(parentCornerData) {
  return request('/api/parent-corner', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(parentCornerData)
  });
}

export async function addParentCornerSection(sectionData) {
  return request('/api/parent-corner/sections', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(sectionData)
  });
}

export async function updateParentCornerSection(index, sectionData) {
  return request(`/api/parent-corner/sections/${index}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(sectionData)
  });
}

export async function deleteParentCornerSection(index) {
  return request(`/api/parent-corner/sections/${index}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
}

// School Contact API functions
export async function getSchoolContact() {
  return request('/api/school-contact', {});
}

export async function updateSchoolContact(contactData) {
  return request('/api/school-contact', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(contactData)
  });
}

// Parent submission functions
export async function submitParentForm(formData) {
  return request('/api/parents', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
}

export async function getParentSubmissions(filters = {}) {
  const params = new URLSearchParams(filters);
  return request(`/api/parents?${params}`, {
    headers: authHeaders()
  });
}

export async function updateParentSubmission(id, data) {
  return request(`/api/parents/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data)
  });
}

export async function deleteParentSubmission(id) {
  return request(`/api/parents/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
}

// Contact Infos API
export async function submitContactInfo(data) {
  return request('/api/parent-queries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

export async function getContactInfos(status = '', page = 1) {
  const params = new URLSearchParams();
  if (status) params.append('status', status);
  params.append('page', page.toString());
  
  return request(`/api/parent-queries?${params.toString()}`, {
    headers: authHeaders()
  });
}

export async function updateContactInfo(id, data) {
  return request(`/api/parent-queries/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data)
  });
}

// Admissions API
export async function submitAdmission(data) {
  return request('/api/admissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

export async function getAdmissions(filters = {}) {
  const params = new URLSearchParams(filters);
  return request(`/api/admissions?${params}`, {
    headers: authHeaders()
  });
}

export async function updateAdmission(id, data) {
  return request(`/api/admissions/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data)
  });
}

export async function deleteAdmission(id) {
  return request(`/api/admissions/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
}

export async function deleteContactInfo(id) {
  return request(`/api/parent-queries/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
}
