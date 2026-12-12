
import { useEffect, useState } from "react";
import API from "../services/api";
import "./Leaves.css";

const initialForm = {
    employeeId: "",
    reason: "",
    fromDate: "",
    toDate: ""
};

function Leaves() {
    const [employees, setEmployees] = useState([]);
    const [leaves, setLeaves] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

const fetchData = async () => {
    try {
        setError("");

        const employeeResponse = await API.get("/employees");
        setEmployees(employeeResponse.data);

        const leaveResponse = await API.get("/leaves");
        setLeaves(leaveResponse.data);

    } catch (err) {
        console.log("Leave API Error:", err.response?.data || err.message);

        setError(
            `API Error: ${err.response?.status || "Network Error"} - ${
                err.response?.data?.message || err.message
            }`
        );
    }
};

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (form.toDate < form.fromDate) {
            setError("End date cannot be before start date.");
            return;
        }

        const employee = employees.find(
            (emp) => emp._id === form.employeeId
        );

        if (!employee) {
            setError("Please select an employee.");
            return;
        }

        try {
            await API.post("/leaves", {
                employeeId: employee._id,
                name: employee.name,
                reason: form.reason,
                fromDate: form.fromDate,
                toDate: form.toDate
            });

            setForm(initialForm);
            setMessage("Leave application submitted successfully!");
            fetchData();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to submit leave application."
            );
        }
    };

    const updateStatus = async (id, status) => {
        setError("");
        setMessage("");

        try {
            await API.put(`/leaves/${id}/status`, { status });

            setMessage(`Leave ${status.toLowerCase()} successfully!`);
            fetchData();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to update leave status."
            );
        }
    };

    return (
        <div className="leaves-page">
            <div className="leaves-heading">
                <div>
                    <h2>Leave Management</h2>
                    <p>Apply for and manage employee leave requests.</p>
                </div>

                <button onClick={fetchData}>Refresh</button>
            </div>

            {error && <p className="leave-error">{error}</p>}
            {message && <p className="leave-success">{message}</p>}

            <form className="leave-form" onSubmit={handleSubmit}>
                <h3>Apply for Leave</h3>

                <div className="leave-form-grid">
                    <select
                        name="employeeId"
                        value={form.employeeId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Employee</option>

                        {employees.map((employee) => (
                            <option key={employee._id} value={employee._id}>
                                {employee.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="text"
                        name="reason"
                        placeholder="Reason for leave"
                        value={form.reason}
                        onChange={handleChange}
                        required
                    />

                    <label>
                        From Date
                        <input
                            type="date"
                            name="fromDate"
                            value={form.fromDate}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        To Date
                        <input
                            type="date"
                            name="toDate"
                            value={form.toDate}
                            onChange={handleChange}
                            min={form.fromDate || undefined}
                            required
                        />
                    </label>
                </div>

                <button type="submit">Submit Leave</button>
            </form>

            <div className="leave-history">
                <h3>Leave Applications</h3>

                <div className="leave-table-container">
                    <table className="leave-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Reason</th>
                                <th>From</th>
                                <th>To</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {leaves.length === 0 ? (
                                <tr>
                                    <td colSpan="6">No leave applications found.</td>
                                </tr>
                            ) : (
                                leaves.map((leave) => (
                                    <tr key={leave._id}>
                                        <td>{leave.name}</td>
                                        <td>{leave.reason}</td>
                                        <td>{leave.fromDate}</td>
                                        <td>{leave.toDate}</td>
                                        <td>
                                            <span className={`leave-status ${leave.status.toLowerCase()}`}>
                                                {leave.status}
                                            </span>
                                        </td>
                                        <td>
                                            {leave.status === "Pending" ? (
                                                <div className="leave-actions">
                                                    <button
                                                        className="approve-btn"
                                                        onClick={() => updateStatus(leave._id, "Approved")}
                                                    >
                                                        Approve
                                                    </button>

                                                    <button
                                                        className="reject-btn"
                                                        onClick={() => updateStatus(leave._id, "Rejected")}
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            ) : (
                                                "--"
                                            )}
                                        </td>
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

export default Leaves;
