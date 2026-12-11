import mongoose from 'mongoose'
const employeeSchema=new mongoose.Schema({
    name:String,
    email:String,
    course:String,
});
const Student=mongoose.model("Student",studentSchema);

export default Student;
