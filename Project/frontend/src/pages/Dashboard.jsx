
import { useEffect, useState } from "react";
import API from "../services/api";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";

import "./Dashboard.css";

const COLORS = ["#5c6b4f", "#b8795d", "#292a25", "#8f7a5b", "#5c6e77", "#a39e93"];

function Dashboard() {
    const [employees, setEmployees] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [leaves, setLeaves] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardData = async () => {
            const results = await Promise.allSettled([
                API.get("/employees"),
                API.get("/attendance"),
                API.get("/leaves")
            ]);

            if (results[0].status === "fulfilled") {
                setEmployees(results[0].value.data);
            }

            if (results[1].status === "fulfilled") {
                setAttendance(results[1].value.data);
            }

            if (results[2].status === "fulfilled") {
                setLeaves(results[2].value.data);
            }

            if (results.some((result) => result.status === "rejected")) {
                setError("Some dashboard data could not be loaded. Check your backend APIs.");
            }
        };

        fetchDashboardData();
    }, []);

    const totalEmployees = employees.length;

    const totalSalary = employees.reduce(
        (total, emp) => total + Number(emp.salary || 0),
        0
    );

    const departments = [...new Set(
        employees.map((emp) => emp.department?.trim()).filter(Boolean)
    )];

    const pendingLeaves = leaves.filter(
        (leave) => leave.status === "Pending"
    ).length;

    // Use local date in YYYY-MM-DD format
    const now = new Date();
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    const presentToday = new Set(
        attendance
            .filter((record) => record.date === today)
            .map((record) => String(record.employeeId))
    ).size;

    const attendanceData = [
        { name: "Present", count: presentToday },
        { name: "Absent", count: Math.max(0, totalEmployees - presentToday) }
    ];

    const departmentData = departments.map((department) => ({
        name: department,
        employees: employees.filter(
            (emp) => emp.department?.trim() === department
        ).length
    }));

    const salaryData = departments.map((department) => ({
        name: department,
        salary: employees
            .filter((emp) => emp.department?.trim() === department)
            .reduce((total, emp) => total + Number(emp.salary || 0), 0)
    }));

    const formatSalary = (salary) =>
        `₹${Number(salary || 0).toLocaleString("en-IN")}`;

    return (
        <div className="dashboard">

            <div className="dashboard-heading">
                <div>
                    <h2>Dashboard</h2>
                    <p>Overview of your HR management system.</p>
                </div>
            </div>

            {error && <p className="dashboard-error">{error}</p>}

            {/* Statistics */}
            <div className="stats">

                <div className="stat-card">
                    <p>Total Employees</p>
                    <h2>{totalEmployees}</h2>
                </div>

                <div className="stat-card">
                    <p>Total Departments</p>
                    <h2>{departments.length}</h2>
                </div>

                <div className="stat-card">
                    <p>Present Today</p>
                    <h2>{presentToday}</h2>
                </div>

                <div className="stat-card">
                    <p>Pending Leaves</p>
                    <h2>{pendingLeaves}</h2>
                </div>

                <div className="stat-card">
                    <p>Total Monthly Payroll</p>
                    <h2>{formatSalary(totalSalary)}</h2>
                </div>

            </div>

            {/* Charts */}
            <div className="dashboard-charts">

                <div className="chart-card">
                    <h3>Department-wise Employees</h3>

                    {departmentData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={departmentData}
                                    dataKey="employees"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={90}
                                    label
                                >
                                    {departmentData.map((entry, index) => (
                                        <Cell
                                            key={entry.name}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p>No department data available.</p>
                    )}
                </div>

                <div className="chart-card">
                    <h3>Today's Attendance</h3>

                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={attendanceData}>
                                <CartesianGrid stroke="#e5e2d9" strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" tick={{ fill: "#76766c", fontSize: 12 }} axisLine={{ stroke: "#e5e2d9" }} tickLine={false} />
                                <YAxis allowDecimals={false} tick={{ fill: "#76766c", fontSize: 12 }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ background: "#fffefa", border: "1px solid #cfc9bc", borderRadius: "3px" }} />
                                <Bar dataKey="count" fill="#5c6b4f" radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="chart-card">
                        <h3>Department-wise Salary</h3>

                        {salaryData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={280}>
                                <BarChart data={salaryData}>
                                    <CartesianGrid stroke="#e5e2d9" strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" tick={{ fill: "#76766c", fontSize: 12 }} axisLine={{ stroke: "#e5e2d9" }} tickLine={false} />
                                    <YAxis tick={{ fill: "#76766c", fontSize: 12 }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ background: "#fffefa", border: "1px solid #cfc9bc", borderRadius: "3px" }} formatter={(value) => formatSalary(value)} />
                                    <Bar dataKey="salary" fill="#b8795d" radius={[2, 2, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                    ) : (
                        <p>No salary data available.</p>
                    )}
                </div>

            </div>

            {/* Recent Employees */}
            <div className="table-container">
                <h3>Recent Employees</h3>

                <div className="dashboard-table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Designation</th>
                                <th>Department</th>
                                <th>Salary</th>
                            </tr>
                        </thead>

                        <tbody>
                            {employees.slice(-5).reverse().map((emp) => (
                                <tr key={emp._id}>
                                    <td>{emp.name}</td>
                                    <td>{emp.designation}</td>
                                    <td>{emp.department}</td>
                                    <td>{formatSalary(emp.salary)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {employees.length === 0 && (
                        <p>No employees found.</p>
                    )}
                </div>
            </div>

        </div>
    );
}

export default Dashboard;
