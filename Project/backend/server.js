import express from "express"

const app=express();
const port=1000;
const user=[{
    id: 1,
    name: "Aarav",
    designation: "Senior Engineer",
    mobile: 1233456789,
    dateOfJoining: 12102026,
    salary: 100000000,
    role: "Engineer",
  }]
const userData = [
  {
    id: 1,
    name: "Aarav",
    designation: "Senior Engineer",
    mobile: 1233456789,
    dateOfJoining: 12102026,
    salary: 100000000,
    role: "Engineer",
  }
//   ,{
//     id: 2,
//     name: "Priya",
//     designation: "Frontend Developer",
//     mobile: 9876543210,
//     dateOfJoining: 15032025,
//     salary: 75000,
//     role: "Developer",
//   },
//   {
//     id: 3,
//     name: "Rahul",
//     designation: "Backend Developer",
//     mobile: 8765432109,
//     dateOfJoining: 20062024,
//     salary: 85000,
//     role: "Developer",
//   },
//   {
//     id: 4,
//     name: "Sneha",
//     designation: "HR Manager",
//     mobile: 7654321098,
//     dateOfJoining: 10112023,
//     salary: 90000,
//     role: "HR",
//   },
//   {
//     id: 5,
//     name: "Aditya",
//     designation: "Software Engineer",
//     mobile: 9123456780,
//     dateOfJoining: 15012026,
//     salary: 65000,
//     role: "Engineer",
//   },
//   {
//     id: 6,
//     name: "Ananya",
//     designation: "UI/UX Designer",
//     mobile: 9988776655,
//     dateOfJoining: 18082025,
//     salary: 70000,
//     role: "Designer",
//   },
//   {
//     id: 7,
//     name: "Karan",
//     designation: "Project Manager",
//     mobile: 8877665544,
//     dateOfJoining: 22042022,
//     salary: 120000,
//     role: "Manager",
//   },
//   {
//     id: 8,
//     name: "Ishita",
//     designation: "Data Analyst",
//     mobile: 7766554433,
//     dateOfJoining: 14072024,
//     salary: 80000,
//     role: "Analyst",
//   },
//   {
//     id: 9,
//     name: "Rohan",
//     designation: "DevOps Engineer",
//     mobile: 6655443322,
//     dateOfJoining: 19092025,
//     salary: 95000,
//     role: "Engineer",
//   },
//   {
//     id: 10,
//     name: "Meera",
//     designation: "QA Engineer",
//     mobile: 5544332211,
//     dateOfJoining: 11122024,
//     salary: 72000,
//     role: "Tester",
//   }
];
app.use(express.json());
app.listen(port,()=>{
    console.log(`The function is listenin ${port}`);
});
app.post("/api/auth/login",(req,res)=>{
    try{
        let {name,designation,mobile,date_of_joining,department,salary,role}=req.body;
    
    let data={
        id:userData.length+1,
        name,
        designation,
        mobile,
        date_of_joining,
        department,
        salary,
        role
    };
    userData.push(data);
    res.end("Data added");
    }
    catch(err){
        console.log(`The error is \n ${err}`)
    }
});
app.get('/api/employees',(req,res)=>{
    res.end("Employees management System");
    for(const i=0;i<user.length;i++){
        res.end(JSON.stringify(user[i]));
    }
    // req.end(userData[0]);
})