
import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer"
    },

    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Room"
    },

    checkInDate: Date,

    checkOutDate: Date,

    numberOfGuests: Number,

    totalAmounts: Number,

    bookingStatus: String,

    bookingDate: {
        type: Date,
        default: Date.now
    }
});

const booking = mongoose.model("Booking", bookingSchema);

export default booking;
