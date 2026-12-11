import express from "express";
import dotenv from 'dotenv'
import connectDB from './db.js'
import Employee from "./models/employee.js"
import cors from "cors";
dotenv.config();
connectDB();
const userData=[{
    
    id:1,
    name: "Aarav",
    designation: "Senior Engineer",
    mobile: 1233456789,
    dateOfJoining: 12102026,
    salary: 100000000,
    role: "Engineer"

}];

const port=3000;
const app=express();   



app.use(cors());
app.use(express.json());
app.listen(port,()=>{
    console.log(`server is running on ${port}`);
})
//using get
app.get("/msg",(req,res)=>{
    res.end("Welcome to the express");

});
app.get("/employee",(req,res)=>{
    res.end(JSON.stringify(userData));
});
app.get("/employee/:id",(req,res)=>{
    
    const id=Number(req.params.id);
    const user=userData.find((u)=>u.id==id);
    if(!user){
        return res.status(400).json({message:"User Not Found"});
    }
    return res.status(200).json({message:"Data Recieved",user});
});
//using post
app.post("/newemployee",(req,res)=>{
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
    console.log(err);
    res.end(err);
}
});
//using put
app.put("/put/:id",(req,res)=>{ 
    const id = Number(req.params.id);
    const index = userData.findIndex((u) => u.id === id);
    const user=userData[index];
    let {name,designation,mobile,date_of_joining,department,salary,role}=req.body;
    if (!user) {
    return res.status(404).json({ message: "User Not Found" });
}
    user.name = name;
    user.designation=designation;
    user.mobile=mobile;
    user.date_of_joining=date_of_joining;
    user.department=department;
    user.salary=salary;
    user.role=role;
    return res.status(200).json({message:"Data Changed"});
});

//using delete
app.delete("/delete/:id",(req,res)=>{ 
    const id=req.params.id;
    let user=userData[id-1];
    if (!user) {
    return res.status(404).json({ message: "User Not Found" });
}
    delete userData[id-1] ;
    return res.status(200).json({message:"Data Delelted is",user});
});

app.get("/employeebyid/:id",(req,res)=>{
    try{
        const id=req.params.id;
        let user=userData.find((u)=>u.id==id);
        if(!user){
            res.status(400).json({message:"user not found"});
            res.end("NOt found");    
        }
        else{
            res.status(202).json({message:"user found",user});
            res.end("NOt found");  
        }
    }
    catch(err){
        console.log("error",err);
    }

});
