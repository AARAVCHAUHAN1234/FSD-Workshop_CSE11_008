
import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },
    name: String,
    date: {
        type: String,
        required: true
    },
    checkIn: String,
    checkOut: {
        type: String,
        default: null
    }
});

attendanceSchema.index(
    { employeeId: 1, date: 1 },
    { unique: true }
);

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;
