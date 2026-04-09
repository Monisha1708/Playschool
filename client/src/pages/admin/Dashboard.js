import React, { useEffect, useState } from 'react';
import '../../styles/style.css';
import {
  getFaculties,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  getCurriculum,
  updateCurriculum,
  addCurriculumProgram,
  updateCurriculumProgram,
  deleteCurriculumProgram,
  getAdmissionFees,
  updateAdmissionFees,
  getSchoolContact,
  updateSchoolContact,
  getParentSubmissions,
  updateParentSubmission,
  deleteParentSubmission,
  getContactInfos,
  updateContactInfo,
  getAdmissions,
  updateAdmission,
  deleteAdmission
} from '../../services/api';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Curriculum overview + programs
  const [curriculumText, setCurriculumText] = useState('');
  const [programs, setPrograms] = useState([]);
  const [programForm, setProgramForm] = useState({
    title: '',
    age: '',
    shortDescription: '',
    featuresText: '',
    imageData: ''
  });
  const [editingProgramId, setEditingProgramId] = useState(null);

  // Faculties manager
  const [faculties, setFaculties] = useState([]);
  const [editingFacultyId, setEditingFacultyId] = useState(null);
  const [facultiesLoading, setFacultiesLoading] = useState(false);
  const [facultiesError, setFacultiesError] = useState('');
  const [facultyForm, setFacultyForm] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    department: '',
    qualification: '',
    experience: '',
    bio: '',
    imageFile: null
  });

  // Fees
  const [fees, setFees] = useState({
    play: 30000,
    nursery: 36000,
    jrkg: 48000,
    srkg: 60000,
    daycare: 36000
  });

  // Contact
  const [contact, setContact] = useState({
    email: '',
    phone1: '',
    phone2: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    mapUrl: '',
    workingHours: ''
  });


  // Parent Submissions
  const [parentSubmissions, setParentSubmissions] = useState([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(false);
  const [submissionsError, setSubmissionsError] = useState('');

  // Parent Queries (Contact Form Submissions)
  const [parentQueries, setParentQueries] = useState([]);
  const [queriesLoading, setQueriesLoading] = useState(false);
  const [queriesError, setQueriesError] = useState('');

  // Admissions
  const [admissions, setAdmissions] = useState([]);
  const [admissionsLoading, setAdmissionsLoading] = useState(false);
  const [admissionsError, setAdmissionsError] = useState('');

  // Simple guard: redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.hash = '#/admin/login';
    }
  }, []);


  async function refreshFaculties() {
    setFacultiesError('');
    setFacultiesLoading(true);
    try {
      const data = await getFaculties();
      setFaculties(Array.isArray(data) ? data : []);
    } catch (e) {
      setFacultiesError(e?.message || 'Failed to load faculties');
    } finally {
      setFacultiesLoading(false);
    }
  }

  async function loadCurriculum() {
    try {
      const data = await getCurriculum();
      setCurriculumText(data.overview || '');
      setPrograms(Array.isArray(data.programs) ? data.programs : []);

    } catch (e) {
      console.error('Failed to load curriculum:', e);
    }
  }

  async function loadAdmissionFees() {
    try {
      const data = await getAdmissionFees();
      setFees({
        play: data.play || 30000,
        nursery: data.nursery || 36000,
        jrkg: data.jrkg || 48000,
        srkg: data.srkg || 60000,
        daycare: data.daycare || 36000
      });
    } catch (e) {
      console.error('Failed to load admission fees:', e);
    }
  }

  async function loadSchoolContact() {
    try {
      const data = await getSchoolContact();
      setContact({
        email: data.email || '',
        phone1: data.phone1 || '',
        phone2: data.phone2 || '',
        address: data.address || '',
        city: data.city || '',
        state: data.state || '',
        pincode: data.pincode || '',
        mapUrl: data.mapUrl || '',
        workingHours: data.workingHours || ''
      });
    } catch (e) {
      console.error('Failed to load school contact:', e);
    }
  }


  async function loadParentSubmissions() {
    setSubmissionsLoading(true);
    setSubmissionsError('');
    try {
      const data = await getParentSubmissions();
      setParentSubmissions(Array.isArray(data?.submissions) ? data.submissions : []);
    } catch (e) {
      setSubmissionsError(e?.message || 'Failed to load parent submissions');
      setParentSubmissions([]); // Ensure it's an array on error
    } finally {
      setSubmissionsLoading(false);
    }
  }

  async function loadParentQueries() {
    setQueriesLoading(true);
    setQueriesError('');
    try {
      const data = await getContactInfos();
      setParentQueries(Array.isArray(data?.data) ? data.data : []);
    } catch (e) {
      setQueriesError(e?.message || 'Failed to load parent queries');
      setParentQueries([]); // Ensure it's an array on error
    } finally {
      setQueriesLoading(false);
    }
  }

  async function loadAdmissions() {
    setAdmissionsLoading(true);
    setAdmissionsError('');
    try {
      const data = await getAdmissions();
      setAdmissions(Array.isArray(data?.admissions) ? data.admissions : []);
    } catch (e) {
      setAdmissionsError(e?.message || 'Failed to load admissions');
      setAdmissions([]); // Ensure it's an array on error
    } finally {
      setAdmissionsLoading(false);
    }
  }

  useEffect(() => {
    refreshFaculties();
    loadCurriculum();
    loadAdmissionFees();
    loadSchoolContact();
    loadParentSubmissions();
    loadParentQueries();
    loadAdmissions();
  }, []);


  // Curriculum handlers
  async function saveCurriculum(e) {
    e.preventDefault();
    try {
      await updateCurriculum({ overview: curriculumText, programs });
    } catch (error) {
      console.error('Failed to save curriculum:', error);
    }
  }

  async function saveCurriculumOverview() {
    try {
      await updateCurriculum({ overview: curriculumText, programs });
      alert('Curriculum overview saved successfully!');
    } catch (error) {
      console.error('Failed to save curriculum overview:', error);
      alert('Failed to save curriculum overview. Please try again.');
    }
  }

  function resetProgramForm() {
    setProgramForm({ title: '', age: '', shortDescription: '', featuresText: '', imageData: '' });
    setEditingProgramId(null);
  }

  async function savePrograms(next) {
    setPrograms(next);
    try {
      await updateCurriculum({ overview: curriculumText, programs: next });
    } catch (error) {
      console.error('Failed to save programs:', error);
    }
  }

  function onProgramImageChange(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setProgramForm(prev => ({ ...prev, imageData: reader.result }));
    };
    reader.readAsDataURL(file);
  }

  async function submitProgram(e) {
    e.preventDefault();
    if (!programForm.title.trim() || !programForm.age.trim() || !programForm.shortDescription.trim()) {
      alert('Title, age, and short description are required');
      return;
    }

    const features = programForm.featuresText
      .split('\n')
      .map(f => f.trim())
      .filter(Boolean);

    const program = {
      title: programForm.title.trim(),
      age: programForm.age.trim(),
      shortDescription: programForm.shortDescription.trim(),
      features,
      image: programForm.imageData || ''
    };

    try {
      if (editingProgramId !== null) {
        // Update existing program by index
        await updateCurriculumProgram(editingProgramId, program);
      } else {
        // Add new program
        await addCurriculumProgram(program);
      }

      // Reload curriculum data
      await loadCurriculum();
      resetProgramForm();
      alert(editingProgramId !== null ? 'Program updated successfully!' : 'Program added successfully!');
    } catch (error) {
      console.error('Failed to save program:', error);
      alert('Failed to save program: ' + (error.message || 'Unknown error'));
    }
  }

  async function editProgram(index) {
    const program = programs[index];
    setProgramForm({
      title: program.title,
      age: program.age,
      shortDescription: program.shortDescription,
      featuresText: (program.features || []).join('\n'),
      imageData: program.image || ''
    });
    setEditingProgramId(index);
  }

  async function deleteProgram(index) {
    if (!window.confirm('Are you sure you want to delete this program?')) return;

    try {
      await deleteCurriculumProgram(index);
      await loadCurriculum();
    } catch (error) {
      console.error('Failed to delete program:', error);
    }
  }

  // Faculty handlers
  function resetFacultyForm() {
    setFacultyForm({
      name: '',
      email: '',
      phone: '',
      position: '',
      department: '',
      qualification: '',
      experience: '',
      bio: '',
      imageFile: null
    });
    setEditingFacultyId(null);
  }

  async function submitFaculty(e) {
    e.preventDefault();
    if (!facultyForm.name.trim()) return;

    const fd = new FormData();
    fd.append('name', facultyForm.name);
    fd.append('email', facultyForm.email);
    fd.append('phone', facultyForm.phone);
    fd.append('position', facultyForm.position);
    fd.append('department', facultyForm.department);
    fd.append('qualification', facultyForm.qualification);
    fd.append('experience', String(Number(facultyForm.experience) || 0));
    fd.append('bio', facultyForm.bio);
    if (facultyForm.imageFile) {
      fd.append('image', facultyForm.imageFile);
    }

    try {
      if (editingFacultyId) {
        await updateFaculty(editingFacultyId, fd);
      } else {
        await createFaculty(fd);
      }
      resetFacultyForm();
      await refreshFaculties();
    } catch (err) {
      setFacultiesError(err?.message || 'Failed to save faculty');
    }
  }

  function editFaculty(faculty) {
    if (!faculty) return;
    setEditingFacultyId(faculty._id);
    setFacultyForm({
      name: faculty.name || '',
      email: faculty.email || '',
      phone: faculty.phone || '',
      position: faculty.position || '',
      department: faculty.department || '',
      qualification: faculty.qualification || '',
      experience: String(faculty.experience ?? ''),
      bio: faculty.bio || '',
      imageFile: null
    });
  }

  async function deleteFacultyById(id) {
    try {
      await deleteFaculty(id);
      if (editingFacultyId === id) {
        resetFacultyForm();
      }
      await refreshFaculties();
    } catch (err) {
      setFacultiesError(err?.message || 'Failed to delete faculty');
    }
  }

  // Fees handlers
  async function updateFeeField(key, value) {
    const num = Number(value) || 0;
    const next = { ...fees, [key]: num };
    setFees(next);
    try {
      await updateAdmissionFees(next);
    } catch (error) {
      console.error('Failed to update fees:', error);
    }
  }

  async function saveFees() {
    try {
      await updateAdmissionFees(fees);
      alert('Admission fees saved successfully!');
    } catch (error) {
      console.error('Failed to save fees:', error);
      alert('Failed to save admission fees. Please try again.');
    }
  }

  // Contact handlers
  async function updateContactField(key, value) {
    const next = { ...contact, [key]: value };
    setContact(next);
    try {
      await updateSchoolContact(next);
    } catch (error) {
      console.error('Failed to update contact:', error);
    }
  }

  async function updateContact() {
    try {
      await updateSchoolContact(contact);
      alert('Contact information saved successfully!');
    } catch (error) {
      console.error('Failed to save contact:', error);
      alert('Failed to save contact information. Please try again.');
    }
  }

  return (
    <div className="admin-dashboard-page">
      <div className="container">
        <h1 style={{ marginBottom: 24, fontSize: '1.9rem', fontWeight: 800, color: '#102a43', textAlign: 'center' }}>
          Admin Dashboard
        </h1>
        <div className="grid" style={{ marginBottom: 48 }}>
          <div className="card" style={{ gridColumn: 'span 3' }}>
            <h4>Faculties</h4>
            <h2>{facultiesLoading ? '...' : faculties.length}</h2>
          </div>
          <div className="card" style={{ gridColumn: 'span 3' }}>
            <h4>Total Curriculum</h4>
            <h2>{programs.length}</h2>
          </div>
          <div className="card" style={{ gridColumn: 'span 3' }}>
            <h4>Newcomers</h4>
            <h2>{parentSubmissions.length}</h2>
          </div>
          <div className="card" style={{ gridColumn: 'span 3' }}>
            <h4>Parents Queries</h4>
            <h2>{parentQueries.length}</h2>
          </div>
        </div>


        {/* Tabs */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="admin-tabs">
            <button
              type="button"
              className={activeTab === 'overview' ? 'admin-tab active' : 'admin-tab'}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              type="button"
              className={activeTab === 'curriculum' ? 'admin-tab active' : 'admin-tab'}
              onClick={() => setActiveTab('curriculum')}
            >
              Curriculum
            </button>
            <button
              type="button"
              className={activeTab === 'faculties' ? 'admin-tab active' : 'admin-tab'}
              onClick={() => setActiveTab('faculties')}
            >
              Faculties
            </button>
            <button
              type="button"
              className={activeTab === 'fees' ? 'admin-tab active' : 'admin-tab'}
              onClick={() => setActiveTab('fees')}
            >
              Admissions Fees
            </button>
            <button
              type="button"
              className={activeTab === 'contact' ? 'admin-tab active' : 'admin-tab'}
              onClick={() => setActiveTab('contact')}
            >
              Contact Info
            </button>
            <button
              type="button"
              className={activeTab === 'parentSubmissions' ? 'admin-tab active' : 'admin-tab'}
              onClick={() => setActiveTab('parentSubmissions')}
            >
              Parent Submissions
            </button>
            <button
              type="button"
              className={activeTab === 'parentQueries' ? 'admin-tab active' : 'admin-tab'}
              onClick={() => setActiveTab('parentQueries')}
            >
              Parent Queries
            </button>
            <button
              type="button"
              className={activeTab === 'admissions' ? 'admin-tab active' : 'admin-tab'}
              onClick={() => setActiveTab('admissions')}
            >
              Admissions
            </button>
          </div>

          {/* Overview copy */}
          {activeTab === 'overview' && (
            <div className="admin-tab-panel">
              <p>
                Use these admin tools to update curriculum highlights, manage faculty profiles, adjust admission fees,
                and keep contact details up to date.
              </p>
            </div>
          )}

          {/* Curriculum tab */}
          {activeTab === 'curriculum' && (
            <div className="admin-tab-panel admin-curriculum-panel">
              <div className="admin-curriculum-layout">
                <div className="admin-programs-list">
                  <h4>Curriculum Overview</h4>
                  <div className="admin-form">
                    <label className="label">Curriculum Overview</label>
                    <textarea
                      className="input"
                      style={{ minHeight: 120, resize: 'vertical' }}
                      placeholder="Describe your curriculum approach and philosophy..."
                      value={curriculumText}
                      onChange={e => setCurriculumText(e.target.value)}
                    />
                    <div style={{ marginTop: 12 }}>
                      <button
                        type="button"
                        className="btn"
                        onClick={saveCurriculumOverview}
                        style={{ fontSize: '0.9rem', padding: '8px 16px' }}
                      >
                        Save Overview
                      </button>
                    </div>
                  </div>

                  <h4 style={{ marginTop: 32 }}>Programs ({programs.length})</h4>
                  {programs.length === 0 && <p>No programs yet. Use the form to add one.</p>}
                  {programs.map((p, index) => (
                    <div key={index} className="admin-program-item">
                      <div>
                        <strong>{p.title}</strong>
                        {p.age && <div className="admin-program-age">{p.age}</div>}
                      </div>
                      <div className="admin-program-actions">
                        <button type="button" className="btn" onClick={() => editProgram(index)}>Edit</button>
                        <button type="button" className="btn ghost" onClick={() => deleteProgram(index)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={submitProgram} className="admin-form admin-program-form">
                  <h4>{editingProgramId ? 'Edit Program' : 'Add Program'}</h4>
                  <input
                    className="input"
                    placeholder="Program Name (e.g., Play School)"
                    value={programForm.title}
                    onChange={e => setProgramForm({ ...programForm, title: e.target.value })}
                    required
                  />
                  <input
                    className="input"
                    placeholder="Age Group (e.g., 2-3 Years)"
                    value={programForm.age}
                    onChange={e => setProgramForm({ ...programForm, age: e.target.value })}
                    required
                  />
                  <textarea
                    className="input"
                    style={{ minHeight: 60, resize: 'vertical' }}
                    placeholder="Short description"
                    value={programForm.shortDescription}
                    onChange={e => setProgramForm({ ...programForm, shortDescription: e.target.value })}
                    required
                  />
                  <label className="label">Key Features (one per line)</label>
                  <textarea
                    className="input"
                    style={{ minHeight: 80, resize: 'vertical' }}
                    placeholder={"Feature 1\nFeature 2\nFeature 3"}
                    value={programForm.featuresText}
                    onChange={e => setProgramForm({ ...programForm, featuresText: e.target.value })}
                  />
                  <label className="label">Program Image (upload)</label>
                  <input
                    className="input"
                    type="file"
                    accept="image/*"
                    onChange={e => onProgramImageChange(e.target.files && e.target.files[0])}
                  />
                  {programForm.imageData && (
                    <div className="admin-program-image-preview">
                      <img src={programForm.imageData} alt="Program preview" />
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button type="submit" className="btn">
                      {editingProgramId ? 'Update Program' : 'Add Program'}
                    </button>
                    {editingProgramId && (
                      <button type="button" className="btn ghost" onClick={resetProgramForm}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Faculties tab */}
          {activeTab === 'faculties' && (
            <div className="admin-tab-panel admin-faculty-panel">
              <div className="admin-faculty-list">
                {facultiesLoading && <p>Loading faculties...</p>}
                {facultiesError && <p style={{ color: '#b71c1c' }}>{facultiesError}</p>}
                {!facultiesLoading && faculties.length === 0 && <p>No faculty profiles yet.</p>}
                {faculties.map((f) => (
                  <div key={f._id} className="admin-faculty-item">
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <strong style={{ fontSize: '1.1rem', color: '#102a43' }}>{f.name}</strong>
                        <span style={{
                          marginLeft: '12px',
                          padding: '2px 8px',
                          backgroundColor: '#e3f2fd',
                          color: '#1976d2',
                          borderRadius: '12px',
                          fontSize: '0.8rem'
                        }}>
                          {f.department}
                        </span>
                      </div>
                      <div style={{ color: '#546e7a', marginBottom: '4px' }}>
                        <strong>Position:</strong> {f.position}
                      </div>
                      <div style={{ color: '#546e7a', marginBottom: '4px' }}>
                        <strong>Qualification:</strong> {f.qualification}
                      </div>
                      <div style={{ color: '#546e7a', marginBottom: '4px' }}>
                        <strong>Experience:</strong> {f.experience} years
                      </div>
                      <div style={{ color: '#546e7a', marginBottom: '4px' }}>
                        <strong>Email:</strong> {f.email}
                      </div>
                      <div style={{ color: '#546e7a', marginBottom: '4px' }}>
                        <strong>Phone:</strong> {f.phone}
                      </div>
                      {f.bio && (
                        <div style={{ color: '#334e68', fontSize: '0.9rem', marginTop: '8px', fontStyle: 'italic' }}>
                          {f.bio}
                        </div>
                      )}
                    </div>
                    <div className="admin-faculty-actions">
                      <button type="button" className="btn" onClick={() => editFaculty(f)}>Edit</button>
                      <button type="button" className="btn ghost" onClick={() => deleteFacultyById(f._id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={submitFaculty} className="admin-form admin-faculty-form">
                <h4>{editingFacultyId != null ? 'Edit Faculty' : 'Add Faculty'}</h4>
                <input
                  className="input"
                  placeholder="Name"
                  value={facultyForm.name}
                  onChange={e => setFacultyForm({ ...facultyForm, name: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Email"
                  value={facultyForm.email}
                  onChange={e => setFacultyForm({ ...facultyForm, email: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Phone"
                  value={facultyForm.phone}
                  onChange={e => setFacultyForm({ ...facultyForm, phone: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Position (e.g., Teacher)"
                  value={facultyForm.position}
                  onChange={e => setFacultyForm({ ...facultyForm, position: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Department (e.g., Nursery)"
                  value={facultyForm.department}
                  onChange={e => setFacultyForm({ ...facultyForm, department: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Qualification"
                  value={facultyForm.qualification}
                  onChange={e => setFacultyForm({ ...facultyForm, qualification: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Experience (years)"
                  type="number"
                  value={facultyForm.experience}
                  onChange={e => setFacultyForm({ ...facultyForm, experience: e.target.value })}
                  required
                />
                <label className="label">Faculty Image (upload)</label>
                <input
                  className="input"
                  type="file"
                  accept="image/*"
                  onChange={e => {
                    const file = e.target.files && e.target.files[0];
                    setFacultyForm(prev => ({ ...prev, imageFile: file || null }));
                  }}
                />
                <textarea
                  className="input"
                  style={{ minHeight: 80, resize: 'vertical' }}
                  placeholder="Bio"
                  value={facultyForm.bio}
                  onChange={e => setFacultyForm({ ...facultyForm, bio: e.target.value })}
                />

                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button type="submit" className="btn">
                    {editingFacultyId != null ? 'Update Faculty' : 'Add Faculty'}
                  </button>
                  {editingFacultyId != null && (
                    <button type="button" className="btn ghost" onClick={resetFacultyForm}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* Fees tab */}
          {activeTab === 'fees' && (
            <div className="admin-tab-panel admin-fees-panel">
              <div className="grid">
                <div className="card" style={{ gridColumn: 'span 4' }}>
                  <h4>Play School</h4>
                  <input
                    className="input"
                    type="number"
                    value={fees.play}
                    onChange={e => updateFeeField('play', e.target.value)}
                  />
                </div>
                <div className="card" style={{ gridColumn: 'span 4' }}>
                  <h4>JR.KG / LKG</h4>
                  <input
                    className="input"
                    type="number"
                    value={fees.jrkg}
                    onChange={e => updateFeeField('jrkg', e.target.value)}
                  />
                </div>
                <div className="card" style={{ gridColumn: 'span 4' }}>
                  <h4>SR.KG / Kindergarten</h4>
                  <input
                    className="input"
                    type="number"
                    value={fees.srkg}
                    onChange={e => updateFeeField('srkg', e.target.value)}
                  />
                </div>
                <div className="card" style={{ gridColumn: 'span 4' }}>
                  <h4>Daycare</h4>
                  <input
                    className="input"
                    type="number"
                    value={fees.daycare}
                    onChange={e => updateFeeField('daycare', e.target.value)}
                  />
                </div>
              </div>

              <div style={{ marginTop: 24 }}>
                <button
                  type="button"
                  className="btn"
                  onClick={saveFees}
                  style={{ fontSize: '1rem', padding: '12px 24px' }}
                >
                  Save Admission Fees
                </button>
              </div>

              <p style={{ marginTop: 12, fontSize: '0.9rem', color: '#546e7a' }}>
                These values are used by the Admissions payment page. Updating them here will reflect in new payments.
              </p>
            </div>
          )}

          {/* Contact tab */}
          {activeTab === 'contact' && (
            <div className="admin-tab-panel admin-contact-panel">
              <div className="admin-form">
                <label className="label" htmlFor="admin-contact-email">School Email</label>
                <input
                  id="admin-contact-email"
                  className="input"
                  type="email"
                  value={contact.email}
                  onChange={e => updateContactField('email', e.target.value)}
                />

                <label className="label" htmlFor="admin-contact-phone1">Phone 1</label>
                <input
                  id="admin-contact-phone1"
                  className="input"
                  value={contact.phone1}
                  onChange={e => updateContactField('phone1', e.target.value)}
                />

                <label className="label" htmlFor="admin-contact-phone2">Phone 2</label>
                <input
                  id="admin-contact-phone2"
                  className="input"
                  value={contact.phone2}
                  onChange={e => updateContactField('phone2', e.target.value)}
                />

                <label className="label" htmlFor="admin-contact-address">Address</label>
                <input
                  id="admin-contact-address"
                  className="input"
                  value={contact.address}
                  onChange={e => updateContactField('address', e.target.value)}
                />

                <label className="label" htmlFor="admin-contact-city">City</label>
                <input
                  id="admin-contact-city"
                  className="input"
                  value={contact.city}
                  onChange={e => updateContactField('city', e.target.value)}
                />

                <label className="label" htmlFor="admin-contact-state">State</label>
                <input
                  id="admin-contact-state"
                  className="input"
                  value={contact.state}
                  onChange={e => updateContactField('state', e.target.value)}
                />

                <label className="label" htmlFor="admin-contact-pincode">Pincode</label>
                <input
                  id="admin-contact-pincode"
                  className="input"
                  value={contact.pincode}
                  onChange={e => updateContactField('pincode', e.target.value)}
                />

                <label className="label" htmlFor="admin-contact-map">Map URL</label>
                <input
                  id="admin-contact-map"
                  className="input"
                  value={contact.mapUrl}
                  onChange={e => updateContactField('mapUrl', e.target.value)}
                  placeholder="https://maps.google.com/..."
                />

                <label className="label" htmlFor="admin-contact-hours">Working Hours</label>
                <input
                  id="admin-contact-hours"
                  className="input"
                  value={contact.workingHours}
                  onChange={e => updateContactField('workingHours', e.target.value)}
                />

                <p style={{ marginTop: 12, fontSize: '0.9rem', color: '#546e7a' }}>
                  The Contact page will read these values for the contact information display.
                </p>

                <div style={{ marginTop: 24 }}>
                  <button
                    type="button"
                    className="btn"
                    onClick={updateContact}
                    style={{ fontSize: '1rem', padding: '12px 24px' }}
                  >
                    Save Contact Information
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Parent Submissions tab */}
          {activeTab === 'parentSubmissions' && (
            <div className="admin-tab-panel">
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ marginBottom: 16, color: '#102a43' }}>Parent Submissions</h3>
                <p style={{ color: '#546e7a', marginBottom: 24 }}>
                  View and manage parent inquiry submissions from the Parent Corner page.
                </p>
              </div>

              {submissionsLoading ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '1.1rem', color: '#666' }}>Loading submissions...</div>
                </div>
              ) : submissionsError ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ color: '#ef4444', fontSize: '1.1rem' }}>{submissionsError}</div>
                  <button onClick={loadParentSubmissions} className="btn" style={{ marginTop: 16 }}>
                    Retry
                  </button>
                </div>
              ) : parentSubmissions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📋</div>
                  <h3 style={{ fontSize: '1.3rem', color: '#102a43', marginBottom: '12px' }}>
                    No Submissions Yet
                  </h3>
                  <p style={{ color: '#546e7a', fontSize: '1rem' }}>
                    Parent submissions will appear here when parents fill out the form on the Parent Corner page.
                  </p>
                </div>
              ) : (
                <div className="grid" style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                  gap: '24px',
                  height: '70vh',
                  overflowY: 'auto',
                  scrollBehavior: 'smooth',
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  backgroundColor: '#f8fafc',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.05)',
                  alignContent: 'start'
                }}>
                  {parentSubmissions.map((submission) => (
                    <div key={submission._id} className="card" style={{ padding: '24px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                        <div>
                          <h4 style={{ margin: 0, color: '#102a43', fontSize: '1.1rem' }}>
                            {submission.parentName}
                          </h4>
                          <p style={{ margin: '4px 0', color: '#546e7a', fontSize: '0.9rem' }}>
                            Child: {submission.childName} ({submission.childAge})
                          </p>
                          <p style={{ margin: '4px 0', color: '#546e7a', fontSize: '0.9rem' }}>
                            Email: {submission.email}
                          </p>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                            backgroundColor:
                              submission.status === 'pending' ? '#fef3c7' :
                                submission.status === 'reviewed' ? '#dbeafe' :
                                  submission.status === 'contacted' ? '#e0e7ff' :
                                    '#d1fae5',
                            color:
                              submission.status === 'pending' ? '#92400e' :
                                submission.status === 'reviewed' ? '#1e40af' :
                                  submission.status === 'contacted' ? '#3730a3' :
                                    '#065f46'
                          }}>
                            {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                          </span>
                          <button
                            onClick={async () => {
                              if (window.confirm('Are you sure you want to delete this submission?')) {
                                try {
                                  await deleteParentSubmission(submission._id);
                                  await loadParentSubmissions();
                                } catch (error) {
                                  console.error('Failed to delete submission:', error);
                                  alert('Failed to delete submission');
                                }
                              }
                            }}
                            className="btn ghost"
                            style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px', marginTop: '12px' }}>
                          Status:
                        </label>
                        <select
                          value={submission.status}
                          onChange={async (e) => {
                            try {
                              await updateParentSubmission(submission._id, { status: e.target.value });
                              await loadParentSubmissions();
                            } catch (error) {
                              console.error('Failed to update status:', error);
                              alert('Failed to update status');
                            }
                          }}
                          style={{
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            fontSize: '0.9rem',
                            marginRight: '12px'
                          }}
                        >
                          <option value="pending">Pending</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="contacted">Contacted</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>

                      <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>
                          Notes:
                        </label>
                        <textarea
                          value={submission.notes || ''}
                          onChange={async (e) => {
                            try {
                              await updateParentSubmission(submission._id, { notes: e.target.value });
                              await loadParentSubmissions();
                            } catch (error) {
                              console.error('Failed to update notes:', error);
                            }
                          }}
                          placeholder="Add internal notes about this submission..."
                          style={{
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            fontSize: '0.9rem',
                            minHeight: '60px',
                            resize: 'vertical'
                          }}
                        />
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                          {new Date(submission.createdAt).toLocaleDateString()} at {new Date(submission.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Parent Queries tab */}
          {activeTab === 'parentQueries' && (
            <div className="admin-tab-panel">
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ marginBottom: 16, color: '#102a43' }}>Parent Queries (Contact Form Submissions)</h3>
                <p style={{ color: '#546e7a', marginBottom: 24 }}>
                  View and manage contact form submissions from parents and visitors.
                </p>
              </div>

              {queriesLoading ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '1.1rem', color: '#666' }}>Loading queries...</div>
                </div>
              ) : queriesError ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ color: '#ef4444', fontSize: '1.1rem' }}>{queriesError}</div>
                  <button onClick={loadParentQueries} className="btn" style={{ marginTop: 16 }}>
                    Retry
                  </button>
                </div>
              ) : parentQueries.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📧</div>
                  <h3 style={{ fontSize: '1.3rem', color: '#102a43', marginBottom: '12px' }}>
                    No Parent Queries Yet
                  </h3>
                  <p style={{ color: '#546e7a', lineHeight: 1.6 }}>
                    Contact form submissions will appear here when visitors fill out the contact form.
                  </p>
                </div>
              ) : (
                <div className="grid" style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                  gap: '24px',
                  height: '50vh',
                  overflowY: 'auto',
                  scrollBehavior: 'smooth',
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  backgroundColor: '#f8fafc',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.05)',
                  alignContent: 'start'
                }}>
                  {parentQueries.map((query) => (
                    <div key={query._id} className="card" style={{ padding: '24px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                        <div>
                          <h4 style={{ margin: 0, color: '#102a43', fontSize: '1.1rem' }}>
                            {query.name}
                          </h4>
                          <p style={{ margin: '4px 0', color: '#546e7a', fontSize: '0.9rem' }}>
                            {query.email}
                          </p>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            fontWeight: '500',
                            backgroundColor:
                              query.status === 'Pending' ? '#fef3c7' :
                                query.status === 'In Progress' ? '#dbeafe' :
                                  query.status === 'Resolved' ? '#d1fae5' :
                                    '#fee2e2',
                            color:
                              query.status === 'Pending' ? '#92400e' :
                                query.status === 'In Progress' ? '#1e40af' :
                                  query.status === 'Resolved' ? '#065f46' :
                                    '#991b1b'
                          }}>
                            {query.status}
                          </span>
                        </div>
                      </div>

                      <div style={{ marginBottom: '16px' }}>
                        <div style={{ marginBottom: '8px' }}>
                          <strong>Subject:</strong> {query.subject}
                        </div>
                        <div style={{ marginBottom: '8px' }}>
                          <strong>Message:</strong> {query.message}
                        </div>
                        {query.queryType && (
                          <div style={{ marginBottom: '8px' }}>
                            <strong>Type:</strong> {query.queryType}
                          </div>
                        )}
                        {query.priority && (
                          <div style={{ marginBottom: '8px' }}>
                            <strong>Priority:</strong>
                            <span style={{
                              marginLeft: '8px',
                              padding: '2px 6px',
                              borderRadius: '3px',
                              fontSize: '0.8rem',
                              backgroundColor:
                                query.priority === 'High' ? '#fee2e2' :
                                  query.priority === 'Medium' ? '#fef3c7' :
                                    '#dbeafe',
                              color:
                                query.priority === 'High' ? '#991b1b' :
                                  query.priority === 'Medium' ? '#92400e' :
                                    '#1e40af'
                            }}>
                              {query.priority}
                            </span>
                          </div>
                        )}
                      </div>

                      <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px', marginTop: '12px' }}>
                          Status:
                        </label>
                        <select
                          value={query.status}
                          onChange={async (e) => {
                            try {
                              await updateContactInfo(query._id, { status: e.target.value });
                              await loadParentQueries();
                            } catch (error) {
                              console.error('Failed to update status:', error);
                              alert('Failed to update status');
                            }
                          }}
                          style={{
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            fontSize: '0.9rem',
                            marginRight: '12px'
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                          {new Date(query.createdAt).toLocaleDateString()} at {new Date(query.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Admissions tab */}
          {activeTab === 'admissions' && (
            <div className="admin-tab-panel">
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ marginBottom: 16, color: '#102a43' }}>Admissions</h3>
                <p style={{ color: '#546e7a', marginBottom: 24 }}>
                  View and manage completed admission payments and student enrollments.
                </p>
              </div>

              {admissionsLoading ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '1.1rem', color: '#666' }}>Loading admissions...</div>
                </div>
              ) : admissionsError ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ color: '#ef4444', fontSize: '1.1rem' }}>{admissionsError}</div>
                  <button onClick={loadAdmissions} className="btn" style={{ marginTop: 16 }}>
                    Retry
                  </button>
                </div>
              ) : admissions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎓</div>
                  <h3 style={{ fontSize: '1.3rem', color: '#102a43', marginBottom: '12px' }}>
                    No Admissions Yet
                  </h3>
                  <p style={{ color: '#546e7a', lineHeight: 1.6 }}>
                    Admissions will appear here when parents complete the payment process.
                  </p>
                </div>
              ) : (
                <div style={{
                  overflowY: 'auto',
                  scrollBehavior: 'smooth',
                  overflowX: 'hidden',
                  height: '50vh',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  backgroundColor: '#f8fafc',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.05)',
                  padding: '4px'
                }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    fontSize: '0.9rem'
                  }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e5e7eb' }}>
                        <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Student</th>
                        <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Category</th>
                        <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Parent</th>
                        <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Contact</th>
                        <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Payment</th>
                        <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Status</th>
                        <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '600', color: '#374151', fontSize: '0.85rem' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {admissions.map((admission, index) => (
                        <tr key={admission._id} style={{
                          borderBottom: '1px solid #f3f4f6',
                          backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb'
                        }}>
                          <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                            <div>
                              <div style={{ fontWeight: '600', color: '#102a43', marginBottom: '4px' }}>
                                {admission.studentName}
                              </div>
                              <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                                ID: {admission.enrollmentId}
                              </div>
                            </div>
                          </td>
                          <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                            <span style={{
                              backgroundColor: '#e0f2fe',
                              color: '#1e40af',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontSize: '0.8rem',
                              fontWeight: '500'
                            }}>
                              {admission.category}
                            </span>
                          </td>
                          <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                            <div style={{ marginBottom: '4px' }}>
                              <div style={{ fontWeight: '500', color: '#374151' }}>
                                {admission.parentName}
                              </div>
                              <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                                {admission.email}
                              </div>
                            </div>
                          </td>
                          <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                            <div style={{ fontSize: '0.85rem' }}>
                              <div style={{ marginBottom: '2px' }}>
                                <strong>Phone:</strong> {admission.contact}
                              </div>
                              <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                                {new Date(admission.paidAt).toLocaleDateString()}
                              </div>
                            </div>
                          </td>
                          <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                            <div>
                              <div style={{
                                backgroundColor: '#f0fdf4',
                                color: '#166534',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                fontSize: '0.8rem',
                                fontWeight: '500',
                                marginBottom: '4px',
                                display: 'inline-block'
                              }}>
                                {admission.paidVia.toUpperCase()}
                              </div>
                              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                                ₹{admission.category === 'Play School' ? '30,000' :
                                  admission.category === 'Jr.KG' ? '48,000' :
                                    admission.category === 'Sr.KG' ? '60,000' : '36,000'}
                              </div>
                            </div>
                          </td>
                          <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                            <select
                              value={admission.status}
                              onChange={async (e) => {
                                try {
                                  await updateAdmission(admission._id, { status: e.target.value });
                                  await loadAdmissions();
                                } catch (error) {
                                  console.error('Failed to update status:', error);
                                  alert('Failed to update status');
                                }
                              }}
                              style={{
                                padding: '4px 8px',
                                border: '1px solid #d1d5db',
                                borderRadius: '4px',
                                fontSize: '0.8rem',
                                backgroundColor:
                                  admission.status === 'confirmed' ? '#d1fae5' :
                                    admission.status === 'enrolled' ? '#10b981' :
                                      '#fef3c7',
                                color:
                                  admission.status === 'confirmed' ? '#065f46' :
                                    admission.status === 'enrolled' ? '#047857' :
                                      '#92400e',
                                fontWeight: '500'
                              }}
                            >
                              <option value="confirmed">Confirmed</option>
                              <option value="enrolled">Enrolled</option>
                            </select>
                          </td>
                          <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <button
                                onClick={async () => {
                                  if (window.confirm('Are you sure you want to delete this admission?')) {
                                    try {
                                      await deleteAdmission(admission._id);
                                      await loadAdmissions();
                                    } catch (error) {
                                      console.error('Failed to delete admission:', error);
                                      alert('Failed to delete admission');
                                    }
                                  }
                                }}
                                className="btn ghost"
                                style={{
                                  padding: '4px 8px',
                                  fontSize: '0.75rem',
                                  minWidth: '60px'
                                }}
                              >
                                Delete
                              </button>
                              <div style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '4px' }}>
                                {new Date(admission.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
