// src/pages/EmployeeDetailPage.js
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const EmployeeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axiosClient.get(`/emp/employees/${id}`);
        const e = res.data;

        const mapped = {
          id: e.employee_id,
          firstName: e.first_name,
          lastName: e.last_name,
          email: e.email,
          department: e.department,
          position: e.position,
          salary: e.salary,
          dateOfJoining: e.date_of_joining
            ? e.date_of_joining.substring(0, 10)
            : "",
          profilePictureUrl: e.profile_picture
            ? `/uploads/${e.profile_picture}`
            : null,
        };

        setEmployee(mapped);
      } catch (err) {
        console.error("Load employee detail error:", err);
        setError("Failed to load employee details");
        setEmployee(null);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <h3>Loading employee details...</h3>
      </div>
    );
  }

  if (!employee) {
    return (
      <div style={{ padding: 24 }}>
        {error && (
          <p style={{ color: "red", marginBottom: 12 }}>{error}</p>
        )}
        <p>Employee not found.</p>
        <button
          onClick={() => navigate("/employees")}
          style={secondaryButtonStyle}
        >
          Back to List
        </button>
      </div>
    );
  }

  const {
    firstName,
    lastName,
    email,
    department,
    position,
    salary,
    dateOfJoining,
    profilePictureUrl,
  } = employee;

  const photo = profilePictureUrl || null;
  const joinedStr = dateOfJoining || "";

  return (
    <div
      style={{
        padding: 20,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: 24,
          borderRadius: 8,
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: 650,
        }}
      >
        <h2 style={{ marginBottom: 16 }}>View Employee Details</h2>

        {error && (
          <p style={{ color: "red", marginBottom: 12 }}>{error}</p>
        )}

        <div
          style={{
            display: "flex",
            gap: 24,
            alignItems: "flex-start",
            marginBottom: 16,
          }}
        >
          <div>
            {photo ? (
              <img
                src={photo}
                alt="Profile"
                style={{
                  width: 120,
                  height: 120,
                  objectFit: "cover",
                  borderRadius: "50%",
                  border: "2px solid #0b5ed7",
                }}
              />
            ) : (
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  backgroundColor: "#e0e0e0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  color: "#555",
                }}
              >
                No Photo
              </div>
            )}
          </div>

          <div style={{ flex: 1 }}>
            <DetailRow
              label="Name"
              value={`${firstName || ""} ${lastName || ""}`}
            />
            <DetailRow label="Email" value={email} />
            <DetailRow label="Department" value={department} />
            <DetailRow label="Position" value={position} />
            {salary != null && (
              <DetailRow label="Salary" value={`$${salary}`} />
            )}
            {joinedStr && (
              <DetailRow label="Date of Joining" value={joinedStr} />
            )}
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <button
            onClick={() => navigate("/employees")}
            style={secondaryButtonStyle}
          >
            Back to List
          </button>
          <button
            onClick={() => navigate(`/employees/${id}/edit`)}
            style={primaryButtonStyle}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

const DetailRow = ({ label, value }) => (
  <div style={{ marginBottom: 8 }}>
    <strong>{label}:</strong>{" "}
    <span style={{ marginLeft: 4 }}>{value || "-"}</span>
  </div>
);

const primaryButtonStyle = {
  backgroundColor: "#0b5ed7",
  color: "#fff",
  border: "none",
  padding: "8px 18px",
  borderRadius: 4,
  cursor: "pointer",
  marginLeft: 8,
};

const secondaryButtonStyle = {
  backgroundColor: "#6c757d",
  color: "#fff",
  border: "none",
  padding: "8px 18px",
  borderRadius: 4,
  cursor: "pointer",
};

export default EmployeeDetailPage;
