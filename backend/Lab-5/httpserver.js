// import http from "node:http";
// import fs from "node:fs/promises";

// const port = 3001;
// const filePath = "file.txt";

// let userData = [];

// async function readFile() {
//     try {
//         const data = await fs.readFile(filePath, "utf-8");
//         return data;
//     } catch (err) {
//         console.log("Error found:", err);
//         return "";
//     }
// }

// const content = await readFile();

// console.log(content, "12");

// const server = http.createServer((req, resp) => {
//     const url = req.url;
//     const typ = req.method;

//     // GET /msg
//     if (url === "/msg" && typ === "GET") {
//         resp.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         resp.end(JSON.stringify(content));
//     }

//     // GET /sis
//     else if (url === "/sis" && typ === "GET") {
//         resp.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         const user = {
//             name: "aarav",
//             id: 1223
//         };

//         resp.end(JSON.stringify(user));
//     }

//     // POST /create
//     else if (url === "/create" && typ === "POST") {
//         let body = "";

//         req.on("data", (chunk) => {
//             body += chunk;
//         });

//         req.on("end", () => {
//             try {
//                 const data = JSON.parse(body);

//                 const newUser = {
//                     id: data.id,
//                     name: data.name,
//                     age: data.age
//                 };

//                 userData.push(newUser);

//                 resp.writeHead(201, {
//                     "Content-Type": "application/json"
//                 });

//                 resp.end(JSON.stringify({
//                     message: "User created successfully",
//                     user: newUser
//                 }));
//             } catch (err) {
//                 resp.writeHead(400, {
//                     "Content-Type": "application/json"
//                 });

//                 resp.end(JSON.stringify({
//                     message: "Invalid JSON"
//                 }));
//             }
//         });
//     }

//     // GET /user
//     else if (url === "/user" && typ === "GET") {
//         resp.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         resp.end(JSON.stringify(userData));
//     }

//     // GET /user/:id
//     else if (url.startsWith("/user/") && typ === "GET") {
//         const id = url.split("/")[2];

//         const index = userData.findIndex(
//             (u) => u.id == id
//         );

//         if (index === -1) {
//             resp.writeHead(404);
//             return resp.end("User not found");
//         }

//         resp.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         resp.end(JSON.stringify(userData[index]));
//     }

//     // DELETE /delete/:id
//     else if (url.startsWith("/delete/") && typ === "DELETE") {
//         const id = url.split("/")[2];

//         const index = userData.findIndex(
//             (u) => u.id == id
//         );

//         if (index === -1) {
//             resp.writeHead(404);
//             return resp.end("User not found");
//         }

//         userData.splice(index, 1);

//         resp.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         resp.end(JSON.stringify({
//             message: "User deleted successfully"
//         }));
//     }

//     // PUT /put/:id
//     else if (url.startsWith("/put/") && typ === "PUT") {
//         const id = url.split("/")[2];

//         const index = userData.findIndex(
//             (u) => u.id == id
//         );

//         if (index === -1) {
//             resp.writeHead(404);
//             return resp.end("User not found");
//         }

//         let body = "";

//         req.on("data", (chunk) => {
//             body += chunk;
//         });

//         req.on("end", () => {
//             try {
//                 const data = JSON.parse(body);

//                 const updatedUser = {
//                     id: userData[index].id,
//                     name: data.name,
//                     age: data.age
//                 };

//                 userData[index] = updatedUser;

//                 resp.writeHead(200, {
//                     "Content-Type": "application/json"
//                 });

//                 resp.end(JSON.stringify({
//                     message: "User updated successfully",
//                     user: updatedUser
//                 }));
//             } catch (err) {
//                 resp.writeHead(400, {
//                     "Content-Type": "application/json"
//                 });

//                 resp.end(JSON.stringify({
//                     message: "Invalid JSON"
//                 }));
//             }
//         });
//     }

//     // Unknown route
//     else {
//         resp.writeHead(404, {
//             "Content-Type": "text/plain"
//         });

//         resp.end("Route not found");
//     }
// });

// server.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
// });
import http from "node:http";
import fs from "node:fs/promises"

const server=createServer((req,resp)=>{
    const url=req.url
    const type=req.method;
    if(url=="/msg" && type=="GEt"){
        resp.end(json.Stringfy(""))
    }
})