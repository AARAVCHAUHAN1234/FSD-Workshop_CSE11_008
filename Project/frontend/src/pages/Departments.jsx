
import { useEffect, useState } from "react";
import API from "../services/api";
import "./Departments.css";

function Departments() {
    const [employees, setEmployees] = useState([]);
    const [newDepartment, setNewDepartment] = useState("");
    const [error, setError] = useState("");

    const fetchEmployees = async () => {
        try {
            const response = await API.get("/employees");
            setEmployees(response.data);
        } catch (err) {
            setError("Unable to fetch employee data.");
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // Derive department names and employee counts
    const departments = employees.reduce((acc, employee) => {
        const name = employee.department?.trim();

        if (name) {
            const existing = acc.find(
                (department) => department.name.toLowerCase() === name.toLowerCase()
            );

            if (existing) {
                existing.count++;
            } else {
                acc.push({ name, count: 1 });
            }
        }

        return acc;
    }, []);

    // Add a department by assigning it to a new employee
    const handleAddDepartment = async (e) => {
        e.preventDefault();

        const department = newDepartment.trim();

        if (!department) return;

        const alreadyExists = departments.some(
            (item) => item.name.toLowerCase() === department.toLowerCase()
        );

        if (alreadyExists) {
            setError("This department already exists.");
            return;
        }

        // A department exists only when an employee uses it.
        // We will add an employee through Employee Management.
        setError("Department names are derived from employees. Assign this department when adding an employee.");
    };

    return (
        <div className="departments-page">
            <h2>Department Management</h2>
            <p>Departments are automatically generated from employee records.</p>

            {error && <p className="department-error">{error}</p>}

            <form className="department-form" onSubmit={handleAddDepartment}>
                <input
                    type="text"
                    placeholder="Enter department name"
                    value={newDepartment}
                    onChange={(e) => {
                        setNewDepartment(e.target.value);
                        setError("");
                    }}
                />
                <button type="submit">Add Department</button>
            </form>

            <div className="department-grid">
                {departments.map((department) => (
                    <div className="department-card" key={department.name}>
                        <h3>{department.name}</h3>
                        <p>{department.count}</p>
                        <span>Employees</span>
                    </div>
                ))}

                {departments.length === 0 && (
                    <p>No departments found.</p>
                )}
            </div>
        </div>
    );
}

export default Departments;
