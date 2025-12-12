// controllers/employeeController.js
const db = require("../config/db");

// Add Employee
exports.addEmployee = (req, res) => {
  const { name, email, contact, city } = req.body;
  if (!name || !email) return res.status(400).json({ message: "Name and email required" });

  const sql = "INSERT INTO employees (name, email, contact, city) VALUES (?,?,?,?)";
  db.query(sql, [name, email, contact, city], (err, result) => {
    if (err) return res.status(500).json({ message: "DB Error", error: err });
    return res.status(201).json({ message: "Employee Added Successfully", id: result.insertId });
  });
};

// Get All Employees
exports.getEmployees = (req, res) => {
  const sql = "SELECT * FROM employees";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: "DB Error", error: err });
    return res.json(result);
  });
};

// Delete Employee
exports.deleteEmployee = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM employees WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: "DB Error", error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Employee not found" });
    return res.json({ message: "Employee Deleted Successfully" });
  });
};

// Update Employee
exports.updateEmployee = (req, res) => {
  const { id } = req.params;
  const { name, email, contact, city } = req.body;
  const sql = "UPDATE employees SET name=?, email=?, contact=?, city=? WHERE id=?";
  db.query(sql, [name, email, contact, city, id], (err, result) => {
    if (err) return res.status(500).json({ message: "DB Error", error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Employee not found" });
    return res.json({ message: "Employee Updated Successfully" });
  });
};
