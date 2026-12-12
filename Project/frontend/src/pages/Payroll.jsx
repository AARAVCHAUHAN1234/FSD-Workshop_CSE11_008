
import { useEffect, useState } from "react";
import API from "../services/api";
import "./Payroll.css";

function Payroll() {
    const [payroll, setPayroll] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");

    const fetchPayroll = async () => {
        try {
            const response = await API.get("/payroll");

            // Supports either an array response or { payroll: [...] }
            const records = Array.isArray(response.data)
                ? response.data
                : response.data.payroll || [];

            setPayroll(records);
            setError("");
        } catch (err) {
            setError("Unable to fetch payroll data.");
        }
    };

    useEffect(() => {
        fetchPayroll();
    }, []);

    const filteredPayroll = payroll.filter((employee) =>
        `${employee.name} ${employee.department}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const totalSalary = payroll.reduce(
        (total, employee) => total + Number(employee.salary || 0),
        0
    );

    const formatSalary = (salary) =>
        `₹${Number(salary || 0).toLocaleString("en-IN")}`;

    return (
        <div className="payroll-page">
            <div className="payroll-heading">
                <div>
                    <h2>Payroll Management</h2>
                    <p>View employee salary information.</p>
                </div>

                <button onClick={fetchPayroll}>Refresh</button>
            </div>

            {error && <p className="payroll-error">{error}</p>}

            <div className="payroll-summary">
                <div className="payroll-card">
                    <h3>Total Employees</h3>
                    <p>{payroll.length}</p>
                </div>

                <div className="payroll-card">
                    <h3>Total Salary</h3>
                    <p>{formatSalary(totalSalary)}</p>
                </div>
            </div>

            <div className="payroll-table-section">
                <div className="payroll-table-heading">
                    <h3>Employee Salary Details</h3>

                    <input
                        type="text"
                        placeholder="Search by name or department..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="payroll-table-container">
                    <table className="payroll-table">
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Salary</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredPayroll.length === 0 ? (
                                <tr>
                                    <td colSpan="4">No payroll records found.</td>
                                </tr>
                            ) : (
                                filteredPayroll.map((employee) => (
                                    <tr key={employee.employeeId || employee._id}>
                                        <td>
                                            {employee.employeeId || employee._id}
                                        </td>
                                        <td>{employee.name}</td>
                                        <td>{employee.department}</td>
                                        <td>{formatSalary(employee.salary)}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Payroll;
