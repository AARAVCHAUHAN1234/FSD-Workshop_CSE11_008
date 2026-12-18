
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
import Room from "./models/rooms.js";
import Booking from "./models/bookings.js";
import Customer from "./models/customers.js";

const port = 3000;

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/msg", (req, res) => {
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
            data: room
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Adding Room",
            error: err.message
        });
    }
});


app.get("/api/rooms", async (req, res) => {
    try {
        const rooms = await Room.find();

        return res.status(200).json({
            message: "Data Received",
            data: rooms
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Fetching Rooms",
            error: err.message
        });
    }
});


app.get("/api/rooms/:roomNumber", async (req, res) => {
    try {
        const room = await Room.findOne({
            roomNumber: Number(req.params.roomNumber)
        });

        if (!room) {
            return res.status(404).json({
                message: "Room Not Found"
            });
        }

        return res.status(200).json({
            message: "Room Found",
            data: room
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Fetching Room",
            error: err.message
        });
    }
});

app.put("/api/rooms/:roomNumber", async (req, res) => {
    try {
        const room = await Room.findOneAndUpdate(
            { roomNumber: Number(req.params.roomNumber) },
            req.body,
            { new: true, runValidators: true }
        );

        if (!room) {
            return res.status(404).json({
                message: "Room Not Found"
            });
        }

        return res.status(200).json({
            message: "Room Updated Successfully",
            data: room
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Updating Room",
            error: err.message
        });
    }
});

app.delete("/api/rooms/:roomNumber", async (req, res) => {
    try {
        const room = await Room.findOneAndDelete({
            roomNumber: Number(req.params.roomNumber)
        });

        if (!room) {
            return res.status(404).json({
                message: "Room Not Found"
            });
        }

        return res.status(200).json({
            message: "Room Deleted Successfully",
            data: room
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Deleting Room",
            error: err.message
        });
    }
});



app.post("/api/customers", async (req, res) => {
    try {
        const {
            customerName,
            email,
            address,
            isProofType
        } = req.body;

        const newCustomer = new Customer({
            customerName,
            email,
            address,
            isProofType
        });

        await newCustomer.save();

        return res.status(201).json({
            message: "Customer Added Successfully",
            data: newCustomer
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Adding Customer",
            error: err.message
        });
    }
});


app.get("/api/customers", async (req, res) => {
    try {
        const customers = await Customer.find();

        return res.status(200).json({
            message: "Data Received",
            data: customers
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Fetching Customers",
            error: err.message
        });
    }
});


app.get("/api/customers/:customerId", async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.customerId);

        if (!customer) {
            return res.status(404).json({
                message: "Customer Not Found"
            });
        }

        return res.status(200).json({
            message: "Customer Found",
            data: customer
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Fetching Customer",
            error: err.message
        });
    }
});


app.put("/api/customers/:customerId", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.customerId,
            req.body,
            { new: true, runValidators: true }
        );

        if (!customer) {
            return res.status(404).json({
                message: "Customer Not Found"
            });
        }

        return res.status(200).json({
            message: "Customer Updated Successfully",
            data: customer
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Updating Customer",
            error: err.message
        });
    }
});


app.delete("/api/customers/:customerId", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.customerId);

        if (!customer) {
            return res.status(404).json({
                message: "Customer Not Found"
            });
        }

        return res.status(200).json({
            message: "Customer Deleted Successfully",
            data: customer
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Deleting Customer",
            error: err.message
        });
    }
});


app.post("/api/bookings", async (req, res) => {
    try {
        const {
            customerId,
            roomId,
            checkInDate,
            checkOutDate,
            numberOfGuests,
            totalAmounts,
            bookingStatus
        } = req.body;

        const newBooking = new Booking({
            customerId,
            roomId,
            checkInDate,
            checkOutDate,
            numberOfGuests,
            totalAmounts,
            bookingStatus
        });

        await newBooking.save();

        return res.status(201).json({
            message: "Booking Added Successfully",
            data: newBooking
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Adding Booking",
            error: err.message
        });
    }
});


app.get("/api/bookings", async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("customerId")
            .populate("roomId");

        return res.status(200).json({
            message: "Data Received",
            data: bookings
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Fetching Bookings",
            error: err.message
        });
    }
});


app.get("/api/bookings/:bookingId", async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId)
            .populate("customerId")
            .populate("roomId");

        if (!booking) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        return res.status(200).json({
            message: "Booking Found",
            data: booking
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Fetching Booking",
            error: err.message
        });
    }
});


app.put("/api/bookings/:bookingId", async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.bookingId,
            req.body,
            { new: true, runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        return res.status(200).json({
            message: "Booking Updated Successfully",
            data: booking
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Updating Booking",
            error: err.message
        });
    }
});


app.delete("/api/bookings/:bookingId/cancel", async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.bookingId,
            { bookingStatus: "Cancelled" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        return res.status(200).json({
            message: "Booking Cancelled Successfully",
            data: booking
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error Cancelling Booking",
            error: err.message
        });
    }
});



connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on ${port}`);
    });
}).catch((err) => {
    console.error("Database connection failed:", err.message);
});
