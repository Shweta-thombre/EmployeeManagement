import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const EmployeeFrom = ({ onSave, selectedEmployee, onCancel }) => {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    contact: "",
    city: "",
  });

  // Load selected employee for editing
  useEffect(() => {
    if (selectedEmployee) setEmployee(selectedEmployee);
  }, [selectedEmployee]);

  // Handle input change
  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  // Handle submit (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (employee.id) {
        await axios.put(`http://localhost:5000/api/employees/${employee.id}`, employee);
        Swal.fire("Updated!", "Employee updated successfully", "success");
      } else {
        await axios.post("http://localhost:5000/api/employees", employee);
        Swal.fire("Added!", "Employee added successfully", "success");
      }
      setEmployee({ name: "", email: "", contact: "", city: "" });
      onSave();
    } catch (error) {
      Swal.fire("Error!", "Something went wrong!", "error");
    }
  };

  return (
    <div className="card p-3 shadow">
      <h4>{employee.id ? "Edit Employee" : "Register Employee"}</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={employee.name}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={employee.email}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Enter Contact"
          value={employee.contact}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="city"
          placeholder="Enter City"
          value={employee.city}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <button type="submit" className="btn btn-success me-2">
          {employee.id ? "Update" : "Save"}
        </button>
        {employee.id && (
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default EmployeeFrom;
