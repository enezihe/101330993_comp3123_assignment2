// frontend/src/pages/EmployeeListPage.js

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const [departmentFilter, setDepartmentFilter] = useState('');
  const [positionFilter, setPositionFilter]     = useState('');

  const navigate = useNavigate();

  const mapEmployees = (apiEmployees) =>
    apiEmployees.map((e) => ({
      id: e.employee_id,
      firstName: e.first_name,
      lastName: e.last_name,
      email: e.email,
      position: e.position,
      department: e.department,
      salary: e.salary,
      dateOfJoining: e.date_of_joining
        ? new Date(e.date_of_joining).toISOString().slice(0, 10)
        : '',
      profilePictureUrl: e.profile_picture
        ? `/uploads/${e.profile_picture}`
        : null,
    }));

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosClient.get('/emp/employees');
      const apiEmployees = Array.isArray(res.data) ? res.data : [];
      setEmployees(mapEmployees(apiEmployees));
    } catch (err) {
      console.error('Failed to fetch employees', err);
      setError('Failed to load employees.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosClient.get('/emp/employees/search', {
        params: {
          department: departmentFilter || undefined,
          position: positionFilter || undefined,
        },
      });

      const apiEmployees = Array.isArray(res.data) ? res.data : [];
      setEmployees(mapEmployees(apiEmployees));
    } catch (err) {
      console.error('Failed to search employees', err);
      setError('Failed to search employees.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetFilters = () => {
    setDepartmentFilter('');
    setPositionFilter('');
    fetchEmployees();
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAddEmployee = () => {
    navigate('/employees/new');
  };

  const handleView = (id) => {
    navigate(`/employees/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/employees/${id}/edit`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await axiosClient.delete('/emp/employees', { params: { eid: id } });
      setEmployees((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error('Delete failed', err);
      alert('Failed to delete employee');
    }
  };

  if (loading) return <div>Loading employees...</div>;
  if (error)   return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Employees</h2>

      <button onClick={handleAddEmployee} style={{ marginBottom: '1rem' }}>
        Add Employee
      </button>

      {/* Search bar (department / position) */}
      <div
        style={{
          marginBottom: '1rem',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        <input
          type="text"
          placeholder="Filter by department"
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by position"
          value={positionFilter}
          onChange={(e) => setPositionFilter(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={handleResetFilters}>Reset</button>
      </div>

      {employees.length === 0 ? (
        <div>No employees found.</div>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0" width="100%">
          <thead>
            <tr>
              <th>Profile</th>
              <th>First name</th>
              <th>Last name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Date of joining</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>
                  {emp.profilePictureUrl ? (
                    <img
                      src={emp.profilePictureUrl}
                      alt={`${emp.firstName} ${emp.lastName}`}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        objectFit: 'cover',
                      }}
                    />
                  ) : (
                    <span>No image</span>
                  )}
                </td>
                <td>{emp.firstName}</td>
                <td>{emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{emp.position}</td>
                <td>{emp.department}</td>
                <td>{emp.salary != null ? emp.salary : '-'}</td>
                <td>{emp.dateOfJoining}</td>
                <td>
                  <button onClick={() => handleView(emp.id)}>View</button>{' '}
                  <button onClick={() => handleEdit(emp.id)}>Edit</button>{' '}
                  <button onClick={() => handleDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeListPage;
