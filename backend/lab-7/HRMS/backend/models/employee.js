import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
    id: Number,
    name: String,
    designation: String,
    Mobile: Number,
    dateOfJoining: Date,
    salary: Number,
    role: String,
});

const employee = mongoose.model("Employee", employeeSchema);

export default employee;