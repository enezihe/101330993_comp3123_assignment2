// frontend/src/pages/UpdateEmployeePage.js

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

function UpdateEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [firstName, setFirstName]         = useState('');
  const [lastName, setLastName]           = useState('');
  const [email, setEmail]                 = useState('');
  const [position, setPosition]           = useState('');
  const [salary, setSalary]               = useState('');
  const [dateOfJoining, setDateOfJoining] = useState('');
  const [department, setDepartment]       = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [currentProfilePicture, setCurrentProfilePicture] = useState(null);

  const [loading, setLoading]     = useState(false);
  const [saving, setSaving]       = useState(false);
  const [error, setError]         = useState(null);

  const loadEmployee = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosClient.get(`/emp/employees/${id}`);
      const e = res.data;

      setFirstName(e.first_name || '');
      setLastName(e.last_name || '');
      setEmail(e.email || '');
      setPosition(e.position || '');
      setDepartment(e.department || '');
      setSalary(e.salary != null ? String(e.salary) : '');
      setDateOfJoining(
        e.date_of_joining
          ? new Date(e.date_of_joining).toISOString().slice(0, 10)
          : ''
      );
      setCurrentProfilePicture(
        e.profile_picture ? `/uploads/${e.profile_picture}` : null
      );
    } catch (err) {
      console.error(err);
      setError('Failed to load employee.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployee();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('first_name', firstName);
      formData.append('last_name', lastName);
      formData.append('email', email);
      formData.append('position', position);
      formData.append('department', department);

      if (salary !== '') {
        formData.append('salary', salary);
      }

      if (dateOfJoining !== '') {
        formData.append('date_of_joining', dateOfJoining);
      }

      if (profilePicture) {
        formData.append('profile_picture', profilePicture);
      }

      await axiosClient.put(`/emp/employees/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      navigate('/employees');
    } catch (err) {
      console.error(err);
      setError('Failed to update employee.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div>Loading employee...</div>;
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Update Employee</h2>

      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div>
          <label>First Name</label><br />
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Last Name</label><br />
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Position</label><br />
          <input
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Department</label><br />
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Salary</label><br />
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </div>

        <div>
          <label>Date of Joining</label><br />
          <input
            type="date"
            value={dateOfJoining}
            onChange={(e) => setDateOfJoining(e.target.value)}
          />
        </div>

        <div>
          <label>Current Profile Picture</label><br />
          {currentProfilePicture ? (
            <img
              src={currentProfilePicture}
              alt="Current profile"
              style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }}
            />
          ) : (
            <span>No image</span>
          )}
        </div>

        <div>
          <label>New Profile Picture</label><br />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setProfilePicture(e.target.files[0])}
          />
        </div>

        <br />

        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Update Employee'}
        </button>
      </form>
    </div>
  );
}

export default UpdateEmployeePage;
