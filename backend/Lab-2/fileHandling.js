// import fs from "node:fs/promises";
// const filePath="userData.txt";
// //writing content

// async function createFile(content){
//     try{
//     await fs.writeFile(filePath,content,"utf-8");
//     }
//     catch(err){
//         console.log("error found",err);
//     }
//     console.log("File Created Successfully");
    
// }
// //read file function
// async function readFile(){
//     try{
//     const data= await fs.readFile(filePath,"utf-8");
//     console.log(data);
//     }
//     catch(err){
//         console.log("Error found",err);
//     }

//     console.log("File Completed")
// }
// async function appendFile(content){
//     try{
//     await fs.appendFile(filePath,content,"utf-8");
//     console.log("file append");
//     }
//     catch(err){
//         console.log("Error found",err);
//     }
// }

// function deleteFile(){
    
//      try{
//     fs.unlink(filePath);
//     }
//     catch(err){
//         console.log("Error found",err);
//     }
//     console.log("File Deleted")
    
// }
// async function sequence(){
//     await createFile("First Line of Code \n");
//     await appendFile("Second line to append");
//     await readFile();
//     await deleteFile();
// }
// sequence();

import fs from "node:fs/promises"
const data="file.txt";
async function  createFile(content,data){
    await fs.writeFile(data,content,"utf-8");
}
async function readFile(file){
    try{
    const conten=await fs.readFile(file);}
    catch(err){
        console.log(err);
    }
}
async function appendFile(file,content){
    try{
        await fs.appendFile(file,content,'Utf-8');
    }
    catch(err){
        console.log(err);
    }
}
async function sequence(){
await createFile()
}