
import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
    roomNumber: Number,
    roomType: String,
    pricePerNight: Number,
    capacity: Number,
    amenities: [String],
    status: String,
    createdAt: Date
});

const room = mongoose.model("Room", roomSchema);

export default room;
