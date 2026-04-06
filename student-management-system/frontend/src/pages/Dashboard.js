import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import API from '../api';

function Dashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStudents = async () => {
    try {
      const { data } = await API.get('/students');
      setStudents(data);
      setFiltered(data);
    } catch (err) {
      setError('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      students.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.rollNumber.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q)
      )
    );
  }, [search, students]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      await API.delete(`/students/${id}`);
      setStudents((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      alert('Failed to delete student');
    }
  };

  const yearBadge = (year) => {
    const map = {
      '1st Year': 'badge-gray',
      '2nd Year': 'badge-gray',
      '3rd Year': 'badge-blue',
      '4th Year': 'badge-green',
    };
    return map[year] || 'badge-gray';
  };

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="page-header">
          <div>
            <div className="page-title">Dashboard</div>
            <div className="page-subtitle">Manage all student records</div>
          </div>
          <button className="btn btn-primary" style={{ width: 'auto' }} onClick={() => navigate('/add-student')}>
            + Add Student
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total students</div>
            <div className="stat-value">{students.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Departments</div>
            <div className="stat-value">
              {new Set(students.map((s) => s.department)).size}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Search results</div>
            <div className="stat-value">{filtered.length}</div>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="search-row">
          <input
            type="text"
            placeholder="Search by name, roll number, or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">All Students</span>
            <span style={{ fontSize: 12, color: '#888' }}>{filtered.length} records</span>
          </div>

          {loading ? (
            <div className="loading">Loading students...</div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              {search ? 'No students match your search.' : 'No students yet. Click "+ Add Student" to get started.'}
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Roll No.</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((student) => (
                  <tr key={student._id}>
                    <td>
                      <div className="td-name">{student.name}</div>
                      <div className="td-sub">{student.email}</div>
                    </td>
                    <td>{student.rollNumber}</td>
                    <td>{student.department}</td>
                    <td>
                      <span className={`badge ${yearBadge(student.year)}`}>
                        {student.year}
                      </span>
                    </td>
                    <td>{student.phone || '—'}</td>
                    <td>
                      <div className="actions">
                        <button
                          className="btn btn-sm"
                          onClick={() => navigate(`/edit-student/${student._id}`)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(student._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}

export default Dashboard;
