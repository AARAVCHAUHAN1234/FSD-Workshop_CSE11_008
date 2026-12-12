
import { useEffect, useState } from "react";
import API from "../services/api";
import "./Attendance.css";

function Attendance() {
    const [employees, setEmployees] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchData = async () => {
        try {
            const [employeeResponse, attendanceResponse] = await Promise.all([
                API.get("/employees"),
                API.get("/attendance")
            ]);

            setEmployees(employeeResponse.data);
            setAttendance(attendanceResponse.data);
        } catch (err) {
            setError("Unable to load attendance data. Check your backend.");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCheckIn = async () => {
        setError("");
        setMessage("");

        const employee = employees.find(
            (emp) => emp._id === selectedEmployee
        );

        if (!employee) {
            setError("Please select an employee.");
            return;
        }

        try {
            await API.post("/attendance/checkin", {
                employeeId: employee._id,
                name: employee.name
            });

            setMessage("Employee checked in successfully!");
            fetchData();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to check in."
            );
        }
    };

    const handleCheckOut = async () => {
        setError("");
        setMessage("");

        if (!selectedEmployee) {
            setError("Please select an employee.");
            return;
        }

        try {
            await API.post("/attendance/checkout", {
                employeeId: selectedEmployee
            });

            setMessage("Employee checked out successfully!");
            fetchData();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to check out."
            );
        }
    };

    return (
        <div className="attendance-page">
            <div className="attendance-heading">
                <div>
                    <h2>Attendance Management</h2>
                    <p>Record and manage employee attendance.</p>
                </div>

                <button onClick={fetchData}>Refresh</button>
            </div>

            {error && <p className="attendance-error">{error}</p>}
            {message && <p className="attendance-success">{message}</p>}

            <div className="attendance-actions">
                <h3>Mark Attendance</h3>

                <select
                    value={selectedEmployee}
                    onChange={(e) => setSelectedEmployee(e.target.value)}
                >
                    <option value="">Select Employee</option>

                    {employees.map((employee) => (
                        <option key={employee._id} value={employee._id}>
                            {employee.name}
                        </option>
                    ))}
                </select>

                <div className="attendance-buttons">
                    <button onClick={handleCheckIn}>Check In</button>
                    <button onClick={handleCheckOut}>Check Out</button>
                </div>
            </div>

            <div className="attendance-history">
                <h3>Attendance History</h3>

                <div className="attendance-table-container">
                    <table className="attendance-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Date</th>
                                <th>Check In</th>
                                <th>Check Out</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {attendance.length === 0 ? (
                                <tr>
                                    <td colSpan="5">No attendance records found.</td>
                                </tr>
                            ) : (
                                attendance.map((record) => (
                                    <tr key={record._id}>
                                        <td>{record.name}</td>
                                        <td>{record.date}</td>
                                        <td>{record.checkIn || "--"}</td>
                                        <td>{record.checkOut || "--"}</td>
                                        <td>
                                            {record.checkOut
                                                ? "Completed"
                                                : "Checked In"}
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

export default Attendance;
