
import { useEffect, useState } from "react";
import API from "../services/api";
import "./Employees.css";

const emptyForm = {
  name: "",
  designation: "",
  mobile: "",
  dateOfJoining: "",
  department: "",
  salary: "",
  role: "Employee",
};

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    try {
      const response = await API.get("/employees");
      setEmployees(response.data);
    } catch (err) {
      setError("Could not load employees. Check whether the backend is running.");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const employeeData = {
        ...form,
        salary: Number(form.salary),
      };

      if (editingId) {
        await API.put(`/employees/${editingId}`, employeeData);
      } else {
        await API.post("/employees", employeeData);
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save employee.");
    }
  };

  const handleEdit = (employee) => {
    setForm({
      name: employee.name || "",
      designation: employee.designation || "",
      mobile: employee.mobile || "",
      dateOfJoining: employee.dateOfJoining
        ? employee.dateOfJoining.slice(0, 10)
        : "",
      department: employee.department || "",
      salary: employee.salary ?? "",
      role: employee.role || "Employee",
    });

    setEditingId(employee._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await API.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      setError("Could not delete employee.");
    }
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setShowForm(true);
  };

  return (
    <div className="employees-page">
      <div className="employees-heading">
        <div>
          <h2>Employee Management</h2>
          <p>Manage your organization's employees.</p>
        </div>

        <button onClick={openAddForm}>+ Add Employee</button>
      </div>

      {error && <p className="employee-error">{error}</p>}

      {showForm && (
        <form className="employee-form" onSubmit={handleSubmit}>
          <h3>{editingId ? "Edit Employee" : "Add Employee"}</h3>

          <div className="employee-form-grid">
            <input
              name="name"
              placeholder="Employee name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="designation"
              placeholder="Designation"
              value={form.designation}
              onChange={handleChange}
              required
            />

            <input
              name="mobile"
              placeholder="Mobile number"
              value={form.mobile}
              onChange={handleChange}
              required
            />

            <input
              name="dateOfJoining"
              type="date"
              value={form.dateOfJoining}
              onChange={handleChange}
              required
            />

            <input
              name="department"
              placeholder="Department"
              value={form.department}
              onChange={handleChange}
              required
            />

            <input
              name="salary"
              type="number"
              placeholder="Salary"
              min="0"
              value={form.salary}
              onChange={handleChange}
              required
            />

            <input
              name="role"
              placeholder="Role"
              value={form.role}
              onChange={handleChange}
              required
            />
          </div>

          <div className="employee-form-actions">
            <button type="submit">
              {editingId ? "Update Employee" : "Save Employee"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="employee-table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Designation</th>
              <th>Mobile</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="7">No employees found.</td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr key={employee._id}>
                  <td>{employee.name}</td>
                  <td>{employee.designation}</td>
                  <td>{employee.mobile}</td>
                  <td>{employee.department}</td>
                  <td>₹{Number(employee.salary).toLocaleString("en-IN")}</td>
                  <td>{employee.role}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(employee)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(employee._id)}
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
    </div>
  );
}

export default Employees;
