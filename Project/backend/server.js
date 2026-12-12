
import express from "express";
import cors from "cors";

import connectDB from "./db.js";
import Employee from "./models/employee.js";
import Attendance from "./models/Attendance.js";
import Leave from "./models/Leave.js";

const app = express();
const port = 1000;

app.use(cors());
app.use(express.json());

// Register employee
app.post("/api/auth/register", async (req, res) => {
    try {
        const {
            name,
            designation,
            mobile,
            dateOfJoining,
            department,
            salary,
            role
        } = req.body;

        if (
            !name || !designation || !mobile ||
            !dateOfJoining || !department ||
            salary == null || !role
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const employee = await Employee.create({
            name,
            designation,
            mobile,
            dateOfJoining,
            department,
            salary,
            role
        });

        return res.status(201).json({
            message: "Employee registered successfully",
            employee
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Get all employees
app.get("/api/employees", async (req, res) => {
    try {
        const employees = await Employee.find();

        return res.status(200).json(employees);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Login using employee MongoDB ID
app.post("/api/auth/login", async (req, res) => {
    try {
        const { id } = req.body;

        if (!id) {
            return res.status(400).json({
                message: "Employee ID is required"
            });
        }

        const employee = await Employee.findById(id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            message: "Login successful",
            employee
        });

    } catch (error) {
        return res.status(400).json({
            message: "Invalid employee ID"
        });
    }
});

// Add employee
app.post("/api/employees", async (req, res) => {
    try {
        const {
            name,
            designation,
            mobile,
            dateOfJoining,
            department,
            salary,
            role
        } = req.body;

        if (
            !name || !designation || !mobile ||
            !dateOfJoining || !department ||
            salary == null || !role
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const employee = await Employee.create({
            name,
            designation,
            mobile,
            dateOfJoining,
            department,
            salary,
            role
        });

        return res.status(201).json({
            message: "Employee added successfully",
            employee
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Update employee
app.put("/api/employees/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            message: "Employee updated successfully",
            employee
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
});

// Delete employee
app.delete("/api/employees/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(
            req.params.id
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            message: "Employee deleted successfully",
            employee
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
});

// Get departments
app.get("/api/departments", async (req, res) => {
    try {
        const departments = await Employee.distinct("department");

        return res.status(200).json({
            departments
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Attendance check-in
app.post("/api/attendance/checkin", async (req, res) => {
    try {
        const { employeeId } = req.body;

        const employee = await Employee.findById(employeeId);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const today = new Date().toLocaleDateString("en-CA");

        const attendance = await Attendance.findOne({
            employeeId,
            date: today
        });

        if (attendance) {
            return res.status(400).json({
                message: "Already checked in"
            });
        }

        const newAttendance = await Attendance.create({
            employeeId,
            name: employee.name,
            date: today,
            checkIn: new Date().toLocaleTimeString(),
            checkOut: null
        });

        return res.status(201).json({
            message: "Check-in successful",
            attendance: newAttendance
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Already checked in"
            });
        }

        return res.status(500).json({
            message: error.message
        });
    }
});

// Attendance check-out
app.post("/api/attendance/checkout", async (req, res) => {
    try {
        const { employeeId } = req.body;

        const employee = await Employee.findById(employeeId);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const today = new Date().toLocaleDateString("en-CA");

        const attendance = await Attendance.findOne({
            employeeId,
            date: today
        });

        if (!attendance) {
            return res.status(404).json({
                message: "Check-in record not found"
            });
        }

        if (attendance.checkOut) {
            return res.status(400).json({
                message: "Already checked out"
            });
        }

        attendance.checkOut = new Date().toLocaleTimeString();

        await attendance.save();

        return res.status(200).json({
            message: "Check-out successful",
            attendance
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});
app.get("/api/attendance", async (req, res) => {
    try {
        const attendance = await Attendance.find().sort({ date: -1 });
        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
app.get("/api/leaves", async (req, res) => {
    try {
        const leaves = await Leave.find().sort({ createdAt: -1 });
        res.status(200).json(leaves);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Apply for leave
app.post("/api/leaves", async (req, res) => {
    try {
        const {
            employeeId,
            reason,
            fromDate,
            toDate
        } = req.body;

        const employee = await Employee.findById(employeeId);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        if (!reason || !fromDate || !toDate) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (new Date(toDate) < new Date(fromDate)) {
            return res.status(400).json({
                message: "To date cannot be before from date"
            });
        }

        const leave = await Leave.create({
            employeeId,
            name: employee.name,
            reason,
            fromDate,
            toDate
        });

        return res.status(201).json({
            message: "Leave applied successfully",
            leave
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Update leave status
app.put("/api/leaves/:id/status", async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Approved", "Rejected", "Pending"].includes(status)) {
            return res.status(400).json({
                message: "Invalid leave status"
            });
        }

        const leave = await Leave.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!leave) {
            return res.status(404).json({
                message: "Leave not found"
            });
        }

        return res.status(200).json({
            message: "Leave status updated",
            leave
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
});

// Get payroll
app.get("/api/payroll", async (req, res) => {
    try {
        const payroll = await Employee.find().select(
            "name department salary"
        );

        return res.status(200).json({
            message: "Payroll fetched successfully",
            payroll
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Connect database before starting server
connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server is listening on port ${port}`);
        });
    })
    .catch(() => {
        console.log("Server not started because database connection failed");
        process.exit(1);
    });
