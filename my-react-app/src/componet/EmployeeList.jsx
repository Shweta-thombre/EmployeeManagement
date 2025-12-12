import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import EmployeeFrom from "./EmployeeFrom";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Fetch all employees
  const fetchEmployees = async () => {
    const response = await axios.get("http://localhost:5000/api/employees");
    setEmployees(response.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Delete employee
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await axios.delete(`http://localhost:8080/api/employees/${id}`);
      Swal.fire("Deleted!", "Employee removed successfully", "success");
      fetchEmployees();
    }
  };

  // Edit employee
  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
  };

  // After save/update
  const handleSave = () => {
    fetchEmployees();
    setSelectedEmployee(null);
  };

  return (
    <div className="container mt-4">
      <EmployeeFrom
        onSave={handleSave}
        selectedEmployee={selectedEmployee}
        onCancel={() => setSelectedEmployee(null)}
      />

      <h4 className="mt-4">Employee List</h4>
      <table className="table table-striped table-bordered mt-2">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Contact</th>
            <th>City</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                No Employees Found
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.contact}</td>
                <td>{emp.city}</td>
                <td>
                  <button
                    onClick={() => handleEdit(emp)}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(emp.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;
