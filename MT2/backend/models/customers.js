
import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
    customerName: String,
    email: String,
    address: String,
    isProofType: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const customer = mongoose.model("Customer", customerSchema);

export default customer;
