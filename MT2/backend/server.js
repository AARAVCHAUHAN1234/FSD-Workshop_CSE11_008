
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
import roomRoutes from "./models/rooms.js";

const port =3000;
dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/rooms", roomRoutes);

app.get("/msg",(req,res)=>{
    res.end("Welcome to the express");

});
app.post("/api/rooms", async (req, res) => {
    try {
        const {
            roomNumber,
            roomType,
            pricePerNight,
            capacity,
            amenities,
            status
        } = req.body;

        const room = new Room({
            roomNumber,
            roomType,
            pricePerNight,
            capacity,
            amenities,
            status
        });

        await room.save();

        return res.status(201).json({
            message: "Room Added Successfully",
            room
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Adding Room",
            error: err.message
        });
    }
});
app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});
